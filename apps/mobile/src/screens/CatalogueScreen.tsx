import { useEffect, useState } from "react";
import {
  CATALOGUE_CATEGORIES,
  CATALOGUE_SEARCH_EMPTY_QUERY_MESSAGE,
  CATALOGUE_SEARCH_NO_MATCHES_MESSAGE,
  DataAccessConfigError,
  catalogueItemKey,
  catalogueSearchQueryReady,
  parseGbpToPence,
  type CatalogueSearchResult,
  type CustomItem,
  type PublishedCatalogueItem,
} from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { AuthField } from "../components/AuthField";
import { BrandHeader } from "../components/BrandHeader";
import { CategoryIcon } from "../components/CategoryIcon";
import { PrimaryButton } from "../components/PrimaryButton";
import { createMobileDataAccess } from "../auth/mobileDataAccess";

export type CatalogueSelection = {
  itemKey: string;
  label: string;
  categoryKey: string;
  itemCode: string | null;
};

type CatalogueScreenProps = {
  userId: string;
  onBack: () => void;
  onOpenFavourites: () => void;
  onOpenItem: (item: CatalogueSelection) => void;
};

const ATTRIBUTION =
  "Suggested prices come from the Unspent catalogue. They are defaults or estimates, not guaranteed local prices.";

export function CatalogueScreen({
  userId,
  onBack,
  onOpenFavourites,
  onOpenItem,
}: CatalogueScreenProps) {
  const [categoryKey, setCategoryKey] = useState<string | null>(null);
  const [items, setItems] = useState<PublishedCatalogueItem[]>([]);
  const [customItems, setCustomItems] = useState<CustomItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [customLabel, setCustomLabel] = useState("");
  const [customPrice, setCustomPrice] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchCleared, setSearchCleared] = useState(false);
  const [searchResults, setSearchResults] = useState<CatalogueSearchResult[]>(
    [],
  );
  const [searching, setSearching] = useState(false);
  const searchReady = catalogueSearchQueryReady(searchQuery);

  useEffect(() => {
    let cancelled = false;

    async function loadCustomItems() {
      try {
        const dataAccess = createMobileDataAccess();
        const result = await dataAccess.catalogue.listCustomItems(userId);
        if (cancelled) {
          return;
        }
        if (!result.ok) {
          setError(result.message);
          return;
        }
        setCustomItems(result.data);
      } catch (caught) {
        if (!cancelled) {
          setError(
            caught instanceof DataAccessConfigError
              ? caught.message
              : "Your catalogue could not be loaded. Check your connection and try again.",
          );
        }
      }
    }

    void loadCustomItems();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  useEffect(() => {
    let cancelled = false;

    async function runSearch() {
      if (!catalogueSearchQueryReady(searchQuery)) {
        setSearchResults([]);
        setSearching(false);
        return;
      }

      setSearching(true);
      setError(null);

      try {
        const dataAccess = createMobileDataAccess();
        const result = await dataAccess.catalogueSearch.searchCatalogue(
          userId,
          searchQuery,
        );
        if (cancelled) {
          return;
        }
        if (!result.ok) {
          setSearchResults([]);
          setError(result.message);
          return;
        }
        setSearchResults(result.data);
      } catch (caught) {
        if (!cancelled) {
          setSearchResults([]);
          setError(
            caught instanceof DataAccessConfigError
              ? caught.message
              : "The catalogue could not be loaded. Check your connection and try again.",
          );
        }
      } finally {
        if (!cancelled) {
          setSearching(false);
        }
      }
    }

    void runSearch();
    return () => {
      cancelled = true;
    };
  }, [searchQuery, userId]);

  async function openCategory(nextCategoryKey: string) {
    setCategoryKey(nextCategoryKey);
    setLoading(true);
    setError(null);

    const category = CATALOGUE_CATEGORIES.find(
      (entry) => entry.key === nextCategoryKey,
    );
    if (!category) {
      setError("Choose a catalogue category, then try again.");
      setLoading(false);
      return;
    }

    try {
      const dataAccess = createMobileDataAccess();
      const result = await dataAccess.publishedCatalogue.listPublishedItems(
        userId,
        category.key,
      );

      if (!result.ok) {
        setItems([]);
        setError(result.message);
        return;
      }

      setItems(result.data);
      if (result.data.length === 0) {
        setError("No catalogue items are available in this category yet.");
      }
    } catch (caught) {
      setItems([]);
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "The catalogue could not be loaded. Check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function addCustomItem() {
    setError(null);
    const amountPence = parseGbpToPence(customPrice);
    if (amountPence === null) {
      setError("Enter a price in pounds and pence, such as 3.20.");
      return;
    }

    try {
      const dataAccess = createMobileDataAccess();
      const result = await dataAccess.catalogue.createCustomItem(
        userId,
        customLabel,
        amountPence,
      );
      if (!result.ok) {
        setError(result.message);
        return;
      }

      setCustomItems((current) => [result.data, ...current]);
      setCustomLabel("");
      setCustomPrice("");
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
      <Text style={styles.title}>Catalogue</Text>
      <Text style={styles.body}>
        Choose an item you might later record. Browsing does not record an
        unspent amount.
      </Text>
      <PrimaryButton label="Favourites" onPress={onOpenFavourites} />
      <AuthField
        autoCapitalize="none"
        label="Search"
        onChangeText={(value) => {
          setSearchQuery(value);
          if (value.trim()) {
            setSearchCleared(false);
          } else {
            setSearchCleared(true);
          }
        }}
        value={searchQuery}
      />
      {searchCleared && !searchQuery ? (
        <Text style={styles.body}>{CATALOGUE_SEARCH_EMPTY_QUERY_MESSAGE}</Text>
      ) : null}
      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.body}>
          {error}
        </Text>
      ) : null}
      {searching ? <Text style={styles.body}>Searching catalogue…</Text> : null}
      {searchReady && !searching && searchResults.length === 0 && !error ? (
        <Text style={styles.body}>{CATALOGUE_SEARCH_NO_MATCHES_MESSAGE}</Text>
      ) : null}
      {searchReady
        ? searchResults.map((item) => (
            <Pressable
              accessibilityRole="button"
              key={item.itemKey}
              onPress={() => {
                onOpenItem({
                  itemKey: item.itemKey,
                  label: item.label,
                  categoryKey: item.categoryKey,
                  itemCode: item.itemCode,
                });
              }}
              style={styles.row}
            >
              <CategoryIcon categoryKey={item.categoryKey} label={item.label} />
              <Text style={styles.rowLabel}>{item.label}</Text>
            </Pressable>
          ))
        : null}
      {!searchReady && !categoryKey
        ? CATALOGUE_CATEGORIES.map((category) => (
            <Pressable
              accessibilityRole="button"
              key={category.key}
              onPress={() => {
                void openCategory(category.key);
              }}
              style={styles.row}
            >
              <CategoryIcon categoryKey={category.key} label={category.label} />
              <Text style={styles.rowLabel}>{category.label}</Text>
            </Pressable>
          ))
        : null}
      {!searchReady && categoryKey ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            setCategoryKey(null);
            setItems([]);
            setError(null);
          }}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Back to categories</Text>
        </Pressable>
      ) : null}
      {!searchReady && loading ? (
        <Text style={styles.body}>Loading catalogue items…</Text>
      ) : null}
      {!searchReady
        ? items.map((item) => (
            <Pressable
              accessibilityRole="button"
              key={item.itemCode}
              onPress={() => {
                onOpenItem({
                  itemKey: catalogueItemKey(item.itemCode),
                  label: item.displayName,
                  categoryKey: item.categoryKey,
                  itemCode: item.itemCode,
                });
              }}
              style={styles.row}
            >
              <CategoryIcon
                categoryKey={item.categoryKey}
                label={item.displayName}
              />
              <Text style={styles.rowLabel}>{item.displayName}</Text>
            </Pressable>
          ))
        : null}
      {!searchReady ? (
        <>
          <Text style={styles.sectionTitle}>Your items</Text>
          {customItems.length === 0 ? (
            <Text style={styles.body}>You have not added a custom item yet.</Text>
          ) : (
            customItems.map((item) => (
              <Pressable
                accessibilityRole="button"
                key={item.id}
                onPress={() => {
                  onOpenItem({
                    itemKey: `custom:${item.id}`,
                    label: item.label,
                    categoryKey: "custom",
                    itemCode: null,
                  });
                }}
                style={styles.row}
              >
                <CategoryIcon categoryKey="custom" label={item.label} />
                <Text style={styles.rowLabel}>{item.label}</Text>
              </Pressable>
            ))
          )}
        </>
      ) : null}
      <Text style={styles.sectionTitle}>Add a custom item</Text>
      <AuthField
        label="Item name"
        onChangeText={setCustomLabel}
        value={customLabel}
      />
      <AuthField
        keyboardType="decimal-pad"
        label="Price in pounds"
        onChangeText={setCustomPrice}
        value={customPrice}
      />
      <PrimaryButton
        label="Add custom item"
        onPress={() => {
          void addCustomItem();
        }}
      />
      <Text style={styles.attribution}>{ATTRIBUTION}</Text>
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.link}>
        <Text style={styles.linkLabel}>Back to workspace</Text>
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
  title: {
    color: brandTokens.dark,
    fontSize: 28,
    fontWeight: "600",
    marginBottom: 12,
  },
  sectionTitle: {
    color: brandTokens.dark,
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 12,
    marginTop: 16,
  },
  body: {
    color: brandTokens.dark,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 12,
    minHeight: 56,
  },
  rowLabel: {
    color: brandTokens.dark,
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 12,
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
