import { useEffect, useState } from "react";
import {
  DataAccessConfigError,
  itemCodeFromCatalogueKey,
  type FavouriteItem,
} from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { BrandHeader } from "../components/BrandHeader";
import { CategoryIcon } from "../components/CategoryIcon";
import { createMobileDataAccess } from "../auth/mobileDataAccess";
import type { CatalogueSelection } from "./CatalogueScreen";

type FavouritesScreenProps = {
  userId: string;
  onBack: () => void;
  onOpenItem: (item: CatalogueSelection) => void;
};

export function FavouritesScreen({
  userId,
  onBack,
  onOpenItem,
}: FavouritesScreenProps) {
  const [favourites, setFavourites] = useState<FavouriteItem[]>([]);
  const [selections, setSelections] = useState<Record<string, CatalogueSelection>>(
    {},
  );
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadFavourites() {
      try {
        const dataAccess = createMobileDataAccess();
        const [favouriteResult, customResult] = await Promise.all([
          dataAccess.catalogue.listFavourites(userId),
          dataAccess.catalogue.listCustomItems(userId),
        ]);
        if (cancelled) {
          return;
        }
        if (!favouriteResult.ok) {
          setError(favouriteResult.message);
          return;
        }
        if (!customResult.ok) {
          setError(customResult.message);
          return;
        }

        const nextSelections: Record<string, CatalogueSelection> = {};
        for (const custom of customResult.data) {
          nextSelections[`custom:${custom.id}`] = {
            itemKey: `custom:${custom.id}`,
            label: custom.label,
            categoryKey: "custom",
            itemCode: null,
          };
        }

        await Promise.all(
          favouriteResult.data.map(async (favourite) => {
            const itemCode = itemCodeFromCatalogueKey(favourite.itemKey);
            if (!itemCode) {
              return;
            }

            const publishedResult =
              await dataAccess.publishedCatalogue.getPublishedItem(
                userId,
                itemCode,
              );
            if (publishedResult.ok && publishedResult.data) {
              nextSelections[favourite.itemKey] = {
                itemKey: favourite.itemKey,
                label: publishedResult.data.displayName,
                categoryKey: publishedResult.data.categoryKey,
                itemCode,
              };
            }
          }),
        );

        if (!cancelled) {
          setSelections(nextSelections);
          setFavourites(favouriteResult.data);
        }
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

    void loadFavourites();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <BrandHeader />
      <Text style={styles.title}>Favourites</Text>
      <Text style={styles.body}>
        Open a saved item to review its price. This does not record an unspent
        amount.
      </Text>
      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.body}>
          {error}
        </Text>
      ) : null}
      {loading ? <Text style={styles.body}>Loading favourites…</Text> : null}
      {!loading && favourites.length === 0 && !error ? (
        <Text style={styles.body}>You have no favourites yet.</Text>
      ) : null}
      {favourites.map((favourite) => {
        const selection = selections[favourite.itemKey] ?? {
          itemKey: favourite.itemKey,
          label: "Catalogue item",
          categoryKey: "custom",
          itemCode: itemCodeFromCatalogueKey(favourite.itemKey),
        };
        return (
          <Pressable
            accessibilityRole="button"
            key={favourite.id}
            onPress={() => {
              onOpenItem(selection);
            }}
            style={styles.row}
          >
            <CategoryIcon
              categoryKey={selection.categoryKey}
              label={selection.label}
            />
            <Text style={styles.rowLabel}>{selection.label}</Text>
          </Pressable>
        );
      })}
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
  title: {
    color: brandTokens.dark,
    fontSize: 28,
    fontWeight: "600",
    marginBottom: 12,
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
