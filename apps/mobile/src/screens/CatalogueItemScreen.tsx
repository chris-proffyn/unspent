import { useEffect, useState } from "react";
import {
  DataAccessConfigError,
  buildCatalogueComparison,
  formatComparisonSummary,
  formatPenceAsGbp,
  itemCodeFromCatalogueKey,
  parseGbpToPence,
  type PublishedCatalogueItem,
  type StoredPriceProvenance,
} from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { AuthField } from "../components/AuthField";
import { BrandHeader } from "../components/BrandHeader";
import { CategoryIcon } from "../components/CategoryIcon";
import { PrimaryButton } from "../components/PrimaryButton";
import { createMobileDataAccess } from "../auth/mobileDataAccess";
import type { CatalogueSelection } from "./CatalogueScreen";

type CatalogueItemScreenProps = {
  userId: string;
  item: CatalogueSelection;
  onBack: () => void;
  onRecord: () => void;
};

const ATTRIBUTION =
  "Suggested prices come from the Unspent catalogue. They are defaults or estimates, not guaranteed local prices.";

export function CatalogueItemScreen({
  userId,
  item,
  onBack,
  onRecord,
}: CatalogueItemScreenProps) {
  const [label, setLabel] = useState(item.label);
  const [priceInput, setPriceInput] = useState("");
  const [displayedPence, setDisplayedPence] = useState<number | null>(null);
  const [displayedLabel, setDisplayedLabel] = useState<string | null>(null);
  const [comparisonLines, setComparisonLines] = useState<string[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [favourite, setFavourite] = useState(false);
  const [hadDefault, setHadDefault] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadItem() {
      try {
        const dataAccess = createMobileDataAccess();
        const [overrideResult, favouriteResult] = await Promise.all([
          dataAccess.catalogue.getPriceOverride(userId, item.itemKey),
          dataAccess.catalogue.listFavourites(userId),
        ]);

        if (cancelled) {
          return;
        }

        if (!overrideResult.ok) {
          setError(overrideResult.message);
          return;
        }
        if (!favouriteResult.ok) {
          setError(favouriteResult.message);
          return;
        }

        setFavourite(
          favouriteResult.data.some((entry) => entry.itemKey === item.itemKey),
        );

        let published: PublishedCatalogueItem | null = null;
        const itemCode =
          item.itemCode ?? itemCodeFromCatalogueKey(item.itemKey);
        if (itemCode) {
          const publishedResult =
            await dataAccess.publishedCatalogue.getPublishedItem(
              userId,
              itemCode,
            );
          if (!publishedResult.ok) {
            setError(publishedResult.message);
            return;
          }
          published = publishedResult.data;
          if (published) {
            setLabel(published.displayName);
          }
        }

        let customAmount: number | null = null;
        if (item.itemKey.startsWith("custom:")) {
          const customResult = await dataAccess.catalogue.listCustomItems(userId);
          if (!customResult.ok) {
            setError(customResult.message);
            return;
          }
          const custom = customResult.data.find(
            (entry) => `custom:${entry.id}` === item.itemKey,
          );
          customAmount = custom?.amountPence ?? null;
        }

        if (overrideResult.data) {
          setDisplayedLabel("Your price");
          setDisplayedPence(overrideResult.data.amountPence);
          setPriceInput((overrideResult.data.amountPence / 100).toFixed(2));
          setHadDefault(false);
          setComparisonLines([]);
          setMessage(null);
          return;
        }

        if (customAmount !== null) {
          setDisplayedLabel("Your price");
          setDisplayedPence(customAmount);
          setPriceInput((customAmount / 100).toFixed(2));
          setHadDefault(false);
          setComparisonLines([]);
          setMessage(null);
          return;
        }

        if (!published || published.streetPricePence === null) {
          setDisplayedLabel(null);
          setDisplayedPence(null);
          setPriceInput("");
          setHadDefault(false);
          setComparisonLines([]);
          setMessage("No default price is available. Enter a price.");
          return;
        }

        const comparison = buildCatalogueComparison(published);
        setDisplayedLabel(comparison.streetPriceLabel);
        setDisplayedPence(comparison.streetPricePence);
        setPriceInput(
          comparison.streetPricePence !== null
            ? (comparison.streetPricePence / 100).toFixed(2)
            : "",
        );
        setHadDefault(true);
        setComparisonLines(formatComparisonSummary(published, comparison));
        setMessage(
          comparison.streetPriceLabel === "Estimate"
            ? "This street price is an estimate. You can change it."
            : null,
        );
      } catch (caught) {
        if (!cancelled) {
          setError(
            caught instanceof DataAccessConfigError
              ? caught.message
              : "Your catalogue could not be loaded. Check your connection and try again.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadItem();
    return () => {
      cancelled = true;
    };
  }, [item, userId]);

  async function savePrice() {
    setError(null);
    const amountPence = parseGbpToPence(priceInput);
    if (amountPence === null) {
      setError("Enter a price in pounds and pence, such as 3.20.");
      return;
    }

    const provenance: StoredPriceProvenance = hadDefault
      ? "user_adjustment"
      : "manual_entry";

    try {
      const dataAccess = createMobileDataAccess();
      const result = await dataAccess.catalogue.savePriceOverride(
        userId,
        item.itemKey,
        amountPence,
        provenance,
      );
      if (!result.ok) {
        setError(result.message);
        return;
      }

      setDisplayedLabel("Your price");
      setDisplayedPence(amountPence);
      setHadDefault(false);
      setMessage(
        "This price is saved for next time. It does not record an unspent amount.",
      );
    } catch (caught) {
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Your catalogue change could not be saved. Check your connection and try again.",
      );
    }
  }

  async function toggleFavourite() {
    setError(null);
    try {
      const dataAccess = createMobileDataAccess();
      const result = favourite
        ? await dataAccess.catalogue.removeFavourite(userId, item.itemKey)
        : await dataAccess.catalogue.saveFavourite(userId, item.itemKey);
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setFavourite(!favourite);
    } catch (caught) {
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Your catalogue change could not be saved. Check your connection and try again.",
      );
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <BrandHeader />
      <View style={styles.hero}>
        <CategoryIcon categoryKey={item.categoryKey} label={label} />
        <Text style={styles.title}>{label}</Text>
      </View>
      {loading ? (
        <Text style={styles.body}>Loading this item…</Text>
      ) : displayedLabel && displayedPence !== null ? (
        <Text style={styles.body}>
          {displayedLabel} · {formatPenceAsGbp(displayedPence)}
        </Text>
      ) : message ? null : (
        <Text style={styles.body}>No default price is available. Enter a price.</Text>
      )}
      {comparisonLines.map((line) => (
        <Text key={line} style={styles.body}>
          {line}
        </Text>
      ))}
      {message ? (
        <Text accessibilityLiveRegion="polite" style={styles.body}>
          {message}
        </Text>
      ) : null}
      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.body}>
          {error}
        </Text>
      ) : null}
      <AuthField
        keyboardType="decimal-pad"
        label="Price in pounds"
        onChangeText={setPriceInput}
        value={priceInput}
      />
      <PrimaryButton
        label="Save price"
        onPress={() => {
          void savePrice();
        }}
      />
      <View style={styles.spacer} />
      <PrimaryButton
        label={favourite ? "Remove favourite" : "Save favourite"}
        onPress={() => {
          void toggleFavourite();
        }}
      />
      <View style={styles.spacer} />
      <PrimaryButton label="Record an unspent amount" onPress={onRecord} />
      <Text style={styles.attribution}>{ATTRIBUTION}</Text>
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.link}>
        <Text style={styles.linkLabel}>Back to catalogue</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: brandTokens.light,
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
  hero: {
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 16,
  },
  title: {
    color: brandTokens.dark,
    flex: 1,
    fontSize: 28,
    fontWeight: "600",
    marginLeft: 12,
  },
  body: {
    color: brandTokens.dark,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  spacer: {
    height: 12,
  },
  attribution: {
    color: brandTokens.dark,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 24,
  },
  link: {
    justifyContent: "center",
    marginTop: 8,
    minHeight: 44,
  },
  linkLabel: {
    color: brandTokens.dark,
    fontSize: 16,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});
