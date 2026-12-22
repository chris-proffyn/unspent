import type { SupabaseClient } from "@supabase/supabase-js";
import type { AuthResult } from "./auth";
import { createCatalogueOperations, type CustomItem } from "./catalogue";
import { CATALOGUE_CATEGORIES } from "./cataloguePricing";
import {
  catalogueItemKey,
  createPublishedCatalogueOperations,
  type PublishedCatalogueItem,
} from "./publishedCatalogue";

export const CATALOGUE_SEARCH_MIN_LENGTH = 3;
export const CATALOGUE_SEARCH_EMPTY_QUERY_MESSAGE = "enter search string";
export const CATALOGUE_SEARCH_NO_MATCHES_MESSAGE = "no matches";

export type CatalogueSearchResult = {
  itemKey: string;
  label: string;
  categoryKey: string;
  itemCode: string | null;
};

export function normaliseCatalogueSearchText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "");
}

export function catalogueSearchQueryReady(query: string): boolean {
  return (
    normaliseCatalogueSearchText(query).length >= CATALOGUE_SEARCH_MIN_LENGTH
  );
}

function categoryLabelFor(categoryKey: string): string {
  return (
    CATALOGUE_CATEGORIES.find((category) => category.key === categoryKey)
      ?.label ?? ""
  );
}

function matchesNormalisedQuery(value: string, normalisedQuery: string): boolean {
  return normaliseCatalogueSearchText(value).includes(normalisedQuery);
}

export function publishedItemMatchesSearch(
  item: PublishedCatalogueItem,
  query: string,
): boolean {
  const normalisedQuery = normaliseCatalogueSearchText(query);
  if (normalisedQuery.length < CATALOGUE_SEARCH_MIN_LENGTH) {
    return false;
  }

  return (
    matchesNormalisedQuery(item.displayName, normalisedQuery) ||
    matchesNormalisedQuery(item.categoryKey, normalisedQuery) ||
    matchesNormalisedQuery(
      categoryLabelFor(item.categoryKey),
      normalisedQuery,
    ) ||
    matchesNormalisedQuery(item.subcategory ?? "", normalisedQuery)
  );
}

export function customItemMatchesSearch(
  item: CustomItem,
  query: string,
): boolean {
  const normalisedQuery = normaliseCatalogueSearchText(query);
  if (normalisedQuery.length < CATALOGUE_SEARCH_MIN_LENGTH) {
    return false;
  }

  return matchesNormalisedQuery(item.label, normalisedQuery);
}

function compareSearchLabels(left: string, right: string): number {
  return left.localeCompare(right, "en-GB", { sensitivity: "base" });
}

export function searchCatalogueItems(
  publishedItems: PublishedCatalogueItem[],
  customItems: CustomItem[],
  query: string,
): CatalogueSearchResult[] {
  if (!catalogueSearchQueryReady(query)) {
    return [];
  }

  const publishedMatches = publishedItems
    .filter((item) => publishedItemMatchesSearch(item, query))
    .map((item) => ({
      itemKey: catalogueItemKey(item.itemCode),
      label: item.displayName,
      categoryKey: item.categoryKey,
      itemCode: item.itemCode,
    }));

  const customMatches = customItems
    .filter((item) => customItemMatchesSearch(item, query))
    .map((item) => ({
      itemKey: `custom:${item.id}`,
      label: item.label,
      categoryKey: "custom",
      itemCode: null,
    }));

  return [...publishedMatches, ...customMatches].sort((left, right) =>
    compareSearchLabels(left.label, right.label),
  );
}

export function createCatalogueSearchOperations(client: SupabaseClient) {
  const publishedCatalogue = createPublishedCatalogueOperations(client);
  const catalogue = createCatalogueOperations(client);

  return {
    async searchCatalogue(
      userId: string,
      query: string,
    ): Promise<AuthResult<CatalogueSearchResult[]>> {
      if (!userId.trim()) {
        return {
          ok: false,
          message: "Sign in to use your catalogue.",
        };
      }

      if (!catalogueSearchQueryReady(query)) {
        return { ok: true, data: [] };
      }

      const published = await publishedCatalogue.listAllPublishedItems(userId);
      if (!published.ok) {
        return published;
      }

      const custom = await catalogue.listCustomItems(userId);
      if (!custom.ok) {
        return custom;
      }

      return {
        ok: true,
        data: searchCatalogueItems(published.data, custom.data, query),
      };
    },
  };
}
