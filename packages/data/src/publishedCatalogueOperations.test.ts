import type { SupabaseClient } from "@supabase/supabase-js";
import { createPublishedCatalogueOperations } from "./publishedCatalogue";

function createQueryMock() {
  const maybeSingle = jest.fn();
  const order = jest.fn();
  const eqStatus = jest.fn(() => ({ maybeSingle, order }));
  const eq = jest.fn(() => ({ eq: eqStatus, maybeSingle, order }));
  const select = jest.fn(() => ({ eq }));
  const from = jest.fn(() => ({ select }));

  return {
    client: { from } as unknown as SupabaseClient,
    from,
    select,
    eq,
    eqStatus,
    maybeSingle,
    order,
  };
}

describe("createPublishedCatalogueOperations", () => {
  it("rejects catalogue access without a signed-in user", async () => {
    const mock = createQueryMock();
    const catalogue = createPublishedCatalogueOperations(mock.client);

    await expect(
      catalogue.listPublishedItems("", "snacks-and-treats"),
    ).resolves.toEqual({
      ok: false,
      message: "Sign in to use your catalogue.",
    });
    expect(mock.from).not.toHaveBeenCalled();
  });

  it("loads published items for a category from the Unspent catalogue", async () => {
    const mock = createQueryMock();
    mock.order.mockResolvedValue({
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

    const catalogue = createPublishedCatalogueOperations(mock.client);
    await expect(
      catalogue.listPublishedItems("user-1", "snacks-and-treats"),
    ).resolves.toEqual({
      ok: true,
      data: [
        expect.objectContaining({
          itemCode: "Sn-001",
          displayName: "KitKat 4 Finger",
          streetPricePence: 129,
          alternativePackPricePence: 200,
          equivalentUnits: 4,
        }),
      ],
    });
    expect(mock.from).toHaveBeenCalledWith("catalogue_items");
  });

  it("rejects a full published catalogue read without a signed-in user", async () => {
    const mock = createQueryMock();
    const catalogue = createPublishedCatalogueOperations(mock.client);

    await expect(catalogue.listAllPublishedItems("")).resolves.toEqual({
      ok: false,
      message: "Sign in to use your catalogue.",
    });
    expect(mock.from).not.toHaveBeenCalled();
  });

  it("loads all published items for catalogue search", async () => {
    const mock = createQueryMock();
    mock.order.mockResolvedValue({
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

    const catalogue = createPublishedCatalogueOperations(mock.client);
    await expect(catalogue.listAllPublishedItems("user-1")).resolves.toEqual({
      ok: true,
      data: [
        expect.objectContaining({
          itemCode: "Sn-001",
          displayName: "KitKat 4 Finger",
        }),
      ],
    });
    expect(mock.from).toHaveBeenCalledWith("catalogue_items");
    expect(mock.eq).toHaveBeenCalledWith("status", "published");
  });
});
