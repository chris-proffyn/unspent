import type { SupabaseClient } from "@supabase/supabase-js";
import type { CustomItem } from "./catalogue";
import {
  catalogueSearchQueryReady,
  createCatalogueSearchOperations,
  customItemMatchesSearch,
  normaliseCatalogueSearchText,
  publishedItemMatchesSearch,
  searchCatalogueItems,
} from "./catalogueSearch";
import type { PublishedCatalogueItem } from "./publishedCatalogue";

const kitKat: PublishedCatalogueItem = {
  id: "item-1",
  itemCode: "Sn-001",
  categoryKey: "snacks-and-treats",
  subcategory: "Chocolate bars",
  displayName: "KitKat 4 Finger",
  comparisonUnit: "41.5g bar",
  streetChannel: "Single-item retailer",
  streetPricePence: 129,
  streetPriceBasis: "Listed single",
  streetSource: "Chandra Stores (single online)",
  alternativeChannel: "Supermarket",
  alternativeDescription: "4 × 41.5g bars",
  alternativePackPricePence: 200,
  equivalentUnits: 4,
  alternativePriceBasis: "Listed price",
  comparisonType: "Like-for-like",
  alternativeSource: "Sainsbury's (4-pack, standard)",
  notes: null,
  displayOrder: 25,
  currency: "GBP",
};

const latte: PublishedCatalogueItem = {
  ...kitKat,
  id: "item-2",
  itemCode: "Cf-001",
  categoryKey: "coffee-or-drinks-on-the-go",
  subcategory: "Coffee",
  displayName: "Latte",
  comparisonUnit: "1 cup, regular",
  streetPricePence: 375,
  displayOrder: 1,
};

const customTea: CustomItem = {
  id: "custom-1",
  userId: "user-1",
  label: "Corner shop tea",
  amountPence: 150,
  currency: "GBP",
  provenance: "manual_entry",
  createdAt: "2026-12-22T00:00:00.000Z",
  updatedAt: "2026-12-22T00:00:00.000Z",
};

describe("catalogue search helpers", () => {
  it("ignores case, spaces and punctuation", () => {
    expect(normaliseCatalogueSearchText("Kit-Kat 4")).toBe("kitkat4");
    expect(publishedItemMatchesSearch(kitKat, "KIT KAT")).toBe(true);
  });

  it("uses substring matching after 3 characters", () => {
    expect(catalogueSearchQueryReady("La")).toBe(false);
    expect(catalogueSearchQueryReady("Lat")).toBe(true);
    expect(publishedItemMatchesSearch(latte, "Lat")).toBe(true);
    expect(publishedItemMatchesSearch(latte, "att")).toBe(true);
    expect(publishedItemMatchesSearch(latte, "La")).toBe(false);
  });

  it("matches category label, subcategory and category key", () => {
    expect(publishedItemMatchesSearch(kitKat, "sna")).toBe(true);
    expect(publishedItemMatchesSearch(kitKat, "choc")).toBe(true);
    expect(publishedItemMatchesSearch(kitKat, "snacks-and")).toBe(true);
  });

  it("matches a custom item label", () => {
    expect(customItemMatchesSearch(customTea, "shop")).toBe(true);
    expect(customItemMatchesSearch(customTea, "zz")).toBe(false);
  });

  it("keeps a matching item searchable when the price is missing", () => {
    expect(
      publishedItemMatchesSearch(
        { ...kitKat, streetPricePence: null },
        "kit",
      ),
    ).toBe(true);
  });

  it("returns alphabetical results and does not invent aliases", () => {
    expect(searchCatalogueItems([latte, kitKat], [customTea], "kit")).toEqual([
      {
        itemKey: "catalogue:Sn-001",
        label: "KitKat 4 Finger",
        categoryKey: "snacks-and-treats",
        itemCode: "Sn-001",
      },
    ]);
    expect(
      searchCatalogueItems([latte, kitKat], [customTea], "zzz"),
    ).toEqual([]);
    expect(
      searchCatalogueItems([latte, kitKat], [customTea], "a").map(
        (item) => item.label,
      ),
    ).toEqual([]);
    expect(
      searchCatalogueItems([latte, kitKat], [customTea], "tte").map(
        (item) => item.label,
      ),
    ).toEqual(["Latte"]);
    expect(
      searchCatalogueItems([latte, kitKat], [customTea], "shop").map(
        (item) => item.label,
      ),
    ).toEqual(["Corner shop tea"]);
  });
});

describe("createCatalogueSearchOperations", () => {
  it("rejects search without a signed-in user", async () => {
    const from = jest.fn();
    const search = createCatalogueSearchOperations({
      from,
    } as unknown as SupabaseClient);

    await expect(search.searchCatalogue("", "kit")).resolves.toEqual({
      ok: false,
      message: "Sign in to use your catalogue.",
    });
    expect(from).not.toHaveBeenCalled();
  });

  it("searches published catalogue items and the owner's custom items", async () => {
    const publishedOrder = jest.fn().mockResolvedValue({
      data: [
        {
          id: "item-1",
          item_code: "Sn-001",
          category_key: "snacks-and-treats",
          subcategory: "Chocolate bars",
          display_name: "KitKat 4 Finger",
          comparison_unit: "41.5g bar",
          street_channel: "Single-item retailer",
          street_price_pence: 129,
          street_price_basis: "Listed single",
          street_source: "Chandra Stores (single online)",
          alternative_channel: "Supermarket",
          alternative_description: "4 × 41.5g bars",
          alternative_pack_price_pence: 200,
          equivalent_units: "4",
          alternative_price_basis: "Listed price",
          comparison_type: "Like-for-like",
          alternative_source: "Sainsbury's (4-pack, standard)",
          notes: null,
          display_order: 25,
          currency: "GBP",
        },
      ],
      error: null,
    });
    const customOrder = jest.fn().mockResolvedValue({
      data: [
        {
          id: "custom-1",
          user_id: "user-1",
          label: "Corner shop tea",
          amount_pence: 150,
          currency: "GBP",
          provenance: "manual_entry",
          created_at: "2026-12-22T00:00:00.000Z",
          updated_at: "2026-12-22T00:00:00.000Z",
        },
      ],
      error: null,
    });
    const from = jest.fn((table: string) => {
      if (table === "catalogue_items") {
        return {
          select: jest.fn(() => ({
            eq: jest.fn(() => ({ order: publishedOrder })),
          })),
        };
      }

      return {
        select: jest.fn(() => ({
          eq: jest.fn(() => ({ order: customOrder })),
        })),
      };
    });
    const search = createCatalogueSearchOperations({
      from,
    } as unknown as SupabaseClient);

    await expect(search.searchCatalogue("user-1", "kit")).resolves.toEqual({
      ok: true,
      data: [
        {
          itemKey: "catalogue:Sn-001",
          label: "KitKat 4 Finger",
          categoryKey: "snacks-and-treats",
          itemCode: "Sn-001",
        },
      ],
    });
    await expect(search.searchCatalogue("user-1", "shop")).resolves.toEqual({
      ok: true,
      data: [
        {
          itemKey: "custom:custom-1",
          label: "Corner shop tea",
          categoryKey: "custom",
          itemCode: null,
        },
      ],
    });
    expect(from).toHaveBeenCalledWith("catalogue_items");
    expect(from).toHaveBeenCalledWith("custom_items");
    expect(from).not.toHaveBeenCalledWith("open_food_facts");
  });
});
