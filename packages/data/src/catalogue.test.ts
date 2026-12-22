import type { SupabaseClient } from "@supabase/supabase-js";
import { createCatalogueOperations } from "./catalogue";

function createQueryMock() {
  const maybeSingle = jest.fn();
  const single = jest.fn();
  const order = jest.fn();
  const eqSecond = jest.fn(() => ({ maybeSingle, deleteResult: undefined }));
  const eq = jest.fn(() => ({
    eq: eqSecond,
    maybeSingle,
    order,
    single,
  }));
  const select = jest.fn(() => ({ eq, single, order }));
  const upsert = jest.fn(() => ({ select }));
  const insert = jest.fn(() => ({ select }));
  const deleteEq = jest.fn(() => ({ eq: jest.fn() }));
  const deleteFn = jest.fn(() => ({ eq: deleteEq }));
  const from = jest.fn(() => ({
    select,
    upsert,
    insert,
    delete: deleteFn,
  }));

  return {
    client: { from } as unknown as SupabaseClient,
    from,
    select,
    eq,
    eqSecond,
    maybeSingle,
    single,
    order,
    upsert,
    insert,
    deleteFn,
    deleteEq,
  };
}

describe("createCatalogueOperations", () => {
  it("rejects catalogue access without a signed-in user", async () => {
    const mock = createQueryMock();
    const catalogue = createCatalogueOperations(mock.client);

    await expect(catalogue.listPriceOverrides("")).resolves.toEqual({
      ok: false,
      message: "Sign in to use your catalogue.",
    });
    expect(mock.from).not.toHaveBeenCalled();
  });

  it("saves a user price override in whole pence", async () => {
    const mock = createQueryMock();
    mock.single.mockResolvedValue({
      data: {
        id: "override-1",
        user_id: "user-1",
        item_key: "coffee",
        amount_pence: 320,
        currency: "GBP",
        provenance: "user_adjustment",
        created_at: "2026-12-22T00:00:00.000Z",
        updated_at: "2026-12-22T00:00:00.000Z",
      },
      error: null,
    });

    const catalogue = createCatalogueOperations(mock.client);
    await expect(
      catalogue.savePriceOverride("user-1", "coffee", 320, "user_adjustment"),
    ).resolves.toEqual({
      ok: true,
      data: {
        id: "override-1",
        userId: "user-1",
        itemKey: "coffee",
        amountPence: 320,
        currency: "GBP",
        provenance: "user_adjustment",
        createdAt: "2026-12-22T00:00:00.000Z",
        updatedAt: "2026-12-22T00:00:00.000Z",
      },
    });
    expect(mock.from).toHaveBeenCalledWith("user_price_overrides");
    expect(mock.upsert).toHaveBeenCalledWith(
      {
        user_id: "user-1",
        item_key: "coffee",
        amount_pence: 320,
        currency: "GBP",
        provenance: "user_adjustment",
      },
      { onConflict: "user_id,item_key" },
    );
  });

  it("rejects a price that is not whole pence", async () => {
    const mock = createQueryMock();
    const catalogue = createCatalogueOperations(mock.client);

    await expect(
      catalogue.savePriceOverride("user-1", "coffee", 3.2, "user_adjustment"),
    ).resolves.toEqual({
      ok: false,
      message: "Enter a price in whole pence.",
    });
    expect(mock.from).not.toHaveBeenCalled();
  });

  it("loads a saved price override for one item", async () => {
    const mock = createQueryMock();
    mock.maybeSingle.mockResolvedValue({
      data: {
        id: "override-1",
        user_id: "user-1",
        item_key: "coffee",
        amount_pence: 280,
        currency: "GBP",
        provenance: "manual_entry",
        created_at: "2026-12-22T00:00:00.000Z",
        updated_at: "2026-12-22T00:00:00.000Z",
      },
      error: null,
    });

    const catalogue = createCatalogueOperations(mock.client);
    await expect(
      catalogue.getPriceOverride("user-1", "coffee"),
    ).resolves.toEqual({
      ok: true,
      data: {
        id: "override-1",
        userId: "user-1",
        itemKey: "coffee",
        amountPence: 280,
        currency: "GBP",
        provenance: "manual_entry",
        createdAt: "2026-12-22T00:00:00.000Z",
        updatedAt: "2026-12-22T00:00:00.000Z",
      },
    });
  });

  it("fails clearly when catalogue data cannot be loaded", async () => {
    const mock = createQueryMock();
    mock.order.mockResolvedValue({
      data: null,
      error: { message: "network request failed" },
    });

    const catalogue = createCatalogueOperations(mock.client);
    await expect(catalogue.listPriceOverrides("user-1")).resolves.toEqual({
      ok: false,
      message:
        "Your catalogue could not be loaded. Check your connection and try again.",
    });
  });

  it("saves and lists favourites for the signed-in user", async () => {
    const mock = createQueryMock();
    mock.single.mockResolvedValue({
      data: {
        id: "fav-1",
        user_id: "user-1",
        item_key: "coffee",
        created_at: "2026-12-22T00:00:00.000Z",
        updated_at: "2026-12-22T00:00:00.000Z",
      },
      error: null,
    });
    mock.order.mockResolvedValue({
      data: [
        {
          id: "fav-1",
          user_id: "user-1",
          item_key: "coffee",
          created_at: "2026-12-22T00:00:00.000Z",
          updated_at: "2026-12-22T00:00:00.000Z",
        },
      ],
      error: null,
    });

    const catalogue = createCatalogueOperations(mock.client);
    await expect(catalogue.saveFavourite("user-1", "coffee")).resolves.toEqual({
      ok: true,
      data: {
        id: "fav-1",
        userId: "user-1",
        itemKey: "coffee",
        createdAt: "2026-12-22T00:00:00.000Z",
        updatedAt: "2026-12-22T00:00:00.000Z",
      },
    });
    await expect(catalogue.listFavourites("user-1")).resolves.toEqual({
      ok: true,
      data: [
        {
          id: "fav-1",
          userId: "user-1",
          itemKey: "coffee",
          createdAt: "2026-12-22T00:00:00.000Z",
          updatedAt: "2026-12-22T00:00:00.000Z",
        },
      ],
    });
  });

  it("creates a custom item with a label and price", async () => {
    const mock = createQueryMock();
    mock.single.mockResolvedValue({
      data: {
        id: "custom-1",
        user_id: "user-1",
        label: "Corner shop tea",
        amount_pence: 150,
        currency: "GBP",
        provenance: "manual_entry",
        created_at: "2026-12-22T00:00:00.000Z",
        updated_at: "2026-12-22T00:00:00.000Z",
      },
      error: null,
    });

    const catalogue = createCatalogueOperations(mock.client);
    await expect(
      catalogue.createCustomItem("user-1", "Corner shop tea", 150),
    ).resolves.toEqual({
      ok: true,
      data: {
        id: "custom-1",
        userId: "user-1",
        label: "Corner shop tea",
        amountPence: 150,
        currency: "GBP",
        provenance: "manual_entry",
        createdAt: "2026-12-22T00:00:00.000Z",
        updatedAt: "2026-12-22T00:00:00.000Z",
      },
    });
    expect(mock.from).toHaveBeenCalledWith("custom_items");
  });
});
