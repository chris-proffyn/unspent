import type { SupabaseClient } from "@supabase/supabase-js";
import type { AuthResult } from "./auth";
import { mapCatalogueFailure } from "./catalogueFailure";
import { formatPenceAsGbp } from "./cataloguePricing";

export type PublishedCatalogueItem = {
  id: string;
  itemCode: string;
  categoryKey: string;
  subcategory: string | null;
  displayName: string;
  comparisonUnit: string | null;
  streetChannel: string | null;
  streetPricePence: number | null;
  streetPriceBasis: string | null;
  streetSource: string | null;
  alternativeChannel: string | null;
  alternativeDescription: string | null;
  alternativePackPricePence: number | null;
  equivalentUnits: number | null;
  alternativePriceBasis: string | null;
  comparisonType: string | null;
  alternativeSource: string | null;
  notes: string | null;
  displayOrder: number;
  currency: "GBP";
};

export type CatalogueComparison = {
  streetPricePence: number | null;
  streetPriceLabel: string | null;
  alternativePackPricePence: number | null;
  equivalentUnitPricePence: number | null;
  suggestedSavingPence: number | null;
  suggestedSavingPercent: number | null;
  comparisonAvailable: boolean;
};

type CatalogueItemRow = {
  id: string;
  item_code: string;
  category_key: string;
  subcategory: string | null;
  display_name: string;
  comparison_unit: string | null;
  street_channel: string | null;
  street_price_pence: number | null;
  street_price_basis: string | null;
  street_source: string | null;
  alternative_channel: string | null;
  alternative_description: string | null;
  alternative_pack_price_pence: number | null;
  equivalent_units: number | string | null;
  alternative_price_basis: string | null;
  comparison_type: string | null;
  alternative_source: string | null;
  notes: string | null;
  display_order: number;
  currency: string;
};

const CATALOGUE_ITEM_COLUMNS =
  "id, item_code, category_key, subcategory, display_name, comparison_unit, street_channel, street_price_pence, street_price_basis, street_source, alternative_channel, alternative_description, alternative_pack_price_pence, equivalent_units, alternative_price_basis, comparison_type, alternative_source, notes, display_order, currency";

export function catalogueItemKey(itemCode: string): string {
  return `catalogue:${itemCode}`;
}

export function itemCodeFromCatalogueKey(itemKey: string): string | null {
  if (!itemKey.startsWith("catalogue:")) {
    return null;
  }

  const itemCode = itemKey.slice("catalogue:".length).trim();
  return itemCode || null;
}

export function isEstimateBasis(basis: string | null | undefined): boolean {
  return (basis ?? "").trim().toLowerCase() === "estimate";
}

export function streetPriceLabel(basis: string | null | undefined): string {
  return isEstimateBasis(basis) ? "Estimate" : "Default or estimate";
}

function toNumber(value: number | string | null): number | null {
  if (value === null || value === "") {
    return null;
  }

  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function toPublishedItem(row: CatalogueItemRow): PublishedCatalogueItem {
  return {
    id: row.id,
    itemCode: row.item_code,
    categoryKey: row.category_key,
    subcategory: row.subcategory,
    displayName: row.display_name,
    comparisonUnit: row.comparison_unit,
    streetChannel: row.street_channel,
    streetPricePence: row.street_price_pence,
    streetPriceBasis: row.street_price_basis,
    streetSource: row.street_source,
    alternativeChannel: row.alternative_channel,
    alternativeDescription: row.alternative_description,
    alternativePackPricePence: row.alternative_pack_price_pence,
    equivalentUnits: toNumber(row.equivalent_units),
    alternativePriceBasis: row.alternative_price_basis,
    comparisonType: row.comparison_type,
    alternativeSource: row.alternative_source,
    notes: row.notes,
    displayOrder: row.display_order,
    currency: "GBP",
  };
}

export function dividePackPricePence(
  packPricePence: number,
  equivalentUnits: number,
): number | null {
  if (
    !Number.isInteger(packPricePence) ||
    packPricePence < 0 ||
    !Number.isFinite(equivalentUnits) ||
    equivalentUnits <= 0
  ) {
    return null;
  }

  return Math.round(packPricePence / equivalentUnits);
}

export function buildCatalogueComparison(
  item: Pick<
    PublishedCatalogueItem,
    | "streetPricePence"
    | "streetPriceBasis"
    | "alternativePackPricePence"
    | "equivalentUnits"
  >,
): CatalogueComparison {
  const streetPricePence =
    item.streetPricePence !== null &&
    Number.isInteger(item.streetPricePence) &&
    item.streetPricePence >= 0
      ? item.streetPricePence
      : null;

  const equivalentUnitPricePence =
    item.alternativePackPricePence !== null && item.equivalentUnits !== null
      ? dividePackPricePence(
          item.alternativePackPricePence,
          item.equivalentUnits,
        )
      : null;

  const suggestedSavingPence =
    streetPricePence !== null &&
    equivalentUnitPricePence !== null &&
    streetPricePence > equivalentUnitPricePence
      ? streetPricePence - equivalentUnitPricePence
      : null;

  const suggestedSavingPercent =
    suggestedSavingPence !== null && streetPricePence && streetPricePence > 0
      ? Math.round((suggestedSavingPence / streetPricePence) * 1000) / 10
      : null;

  return {
    streetPricePence,
    streetPriceLabel:
      streetPricePence === null ? null : streetPriceLabel(item.streetPriceBasis),
    alternativePackPricePence: item.alternativePackPricePence,
    equivalentUnitPricePence,
    suggestedSavingPence,
    suggestedSavingPercent,
    comparisonAvailable:
      streetPricePence !== null && equivalentUnitPricePence !== null,
  };
}

export function formatComparisonSummary(
  item: PublishedCatalogueItem,
  comparison: CatalogueComparison,
): string[] {
  const lines: string[] = [];

  if (comparison.streetPricePence !== null && comparison.streetPriceLabel) {
    lines.push(
      `${comparison.streetPriceLabel} street price · ${formatPenceAsGbp(comparison.streetPricePence)}`,
    );
  }

  if (
    comparison.alternativePackPricePence !== null &&
    item.alternativeDescription
  ) {
    lines.push(
      `${item.alternativeChannel ?? "Lower-cost option"} · ${item.alternativeDescription} · ${formatPenceAsGbp(comparison.alternativePackPricePence)}`,
    );
  }

  if (comparison.equivalentUnitPricePence !== null) {
    lines.push(
      `Equivalent unit price · ${formatPenceAsGbp(comparison.equivalentUnitPricePence)}`,
    );
  }

  if (
    comparison.suggestedSavingPence !== null &&
    comparison.suggestedSavingPercent !== null
  ) {
    lines.push(
      `Illustrative saving · ${formatPenceAsGbp(comparison.suggestedSavingPence)} · ${comparison.suggestedSavingPercent.toFixed(1)}%`,
    );
  }

  return lines;
}

function requireSignedIn(userId: string): AuthResult<string> {
  if (!userId.trim()) {
    return {
      ok: false,
      message: "Sign in to use your catalogue.",
    };
  }

  return { ok: true, data: userId };
}

export function createPublishedCatalogueOperations(client: SupabaseClient) {
  return {
    async listPublishedItems(
      userId: string,
      categoryKey: string,
    ): Promise<AuthResult<PublishedCatalogueItem[]>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      const category = categoryKey.trim();
      if (!category) {
        return {
          ok: false,
          message: "Choose a catalogue category, then try again.",
        };
      }

      try {
        const result = await client
          .from("catalogue_items")
          .select(CATALOGUE_ITEM_COLUMNS)
          .eq("category_key", category)
          .eq("status", "published")
          .order("display_order", { ascending: true });

        if (result.error) {
          return mapCatalogueFailure(result.error, "load");
        }

        return {
          ok: true,
          data: (result.data ?? []).map((row) =>
            toPublishedItem(row as CatalogueItemRow),
          ),
        };
      } catch (error) {
        return mapCatalogueFailure(error, "load");
      }
    },

    async listAllPublishedItems(
      userId: string,
    ): Promise<AuthResult<PublishedCatalogueItem[]>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const result = await client
          .from("catalogue_items")
          .select(CATALOGUE_ITEM_COLUMNS)
          .eq("status", "published")
          .order("display_name", { ascending: true });

        if (result.error) {
          return mapCatalogueFailure(result.error, "load");
        }

        return {
          ok: true,
          data: (result.data ?? []).map((row) =>
            toPublishedItem(row as CatalogueItemRow),
          ),
        };
      } catch (error) {
        return mapCatalogueFailure(error, "load");
      }
    },

    async getPublishedItem(
      userId: string,
      itemCode: string,
    ): Promise<AuthResult<PublishedCatalogueItem | null>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      const code = itemCode.trim();
      if (!code) {
        return {
          ok: false,
          message: "Choose an item before saving a catalogue change.",
        };
      }

      try {
        const result = await client
          .from("catalogue_items")
          .select(CATALOGUE_ITEM_COLUMNS)
          .eq("item_code", code)
          .eq("status", "published")
          .maybeSingle();

        if (result.error) {
          return mapCatalogueFailure(result.error, "load");
        }

        return {
          ok: true,
          data: result.data
            ? toPublishedItem(result.data as CatalogueItemRow)
            : null,
        };
      } catch (error) {
        return mapCatalogueFailure(error, "load");
      }
    },
  };
}
