import { createCatalogueSourceOperations } from "./catalogueSources";
import { readCatalogueSourcePublicConfig } from "./catalogueSourceConfig";

describe("catalogue source loading", () => {
  const config = readCatalogueSourcePublicConfig({});

  it("returns a clear message when Open Prices cannot be loaded", async () => {
    const sources = createCatalogueSourceOperations(config, {
      fetch: jest.fn().mockRejectedValue(new Error("network down")),
    });

    await expect(
      sources.loadCategoryPrices("snacks-and-treats"),
    ).resolves.toEqual({
      ok: false,
      message: "Open Prices could not be loaded. Enter a price to continue.",
    });
  });

  it("fails clearly when Open Prices returns an error response", async () => {
    const sources = createCatalogueSourceOperations(config, {
      fetch: jest.fn().mockResolvedValue({
        ok: false,
        status: 503,
      }),
    });

    await expect(
      sources.loadCategoryPrices("snacks-and-treats"),
    ).resolves.toEqual({
      ok: false,
      message: "Open Prices could not be loaded. Enter a price to continue.",
    });
  });

  it("fails clearly when Open Food Facts cannot be loaded", async () => {
    const sources = createCatalogueSourceOperations(config, {
      fetch: jest.fn().mockRejectedValue(new Error("network down")),
    });

    await expect(
      sources.loadProductFromOpenFoodFacts("00805476"),
    ).resolves.toEqual({
      ok: false,
      message:
        "Open Food Facts could not be loaded. You can still enter a price.",
    });
  });

  it("loads category prices with the default fetch binding", async () => {
    const originalFetch = global.fetch;
    global.fetch = jest.fn(function fetchMock(this: unknown) {
      if (this !== undefined && this !== globalThis) {
        throw new TypeError("Illegal invocation");
      }

      return Promise.resolve({
        ok: true,
        json: async () => ({
          items: [
            {
              price: 3.2,
              currency: "GBP",
              date: "2026-12-01",
              product_code: "1",
              product: {
                code: "1",
                product_name: "Coffee",
                image_url: null,
              },
              location: { osm_address_country_code: "GB" },
            },
          ],
        }),
      });
    }) as unknown as typeof fetch;

    try {
      const sources = createCatalogueSourceOperations(config);
      await expect(
        sources.loadCategoryPrices("snacks-and-treats"),
      ).resolves.toEqual({
        ok: true,
        data: [
          {
            amount: 3.2,
            currency: "GBP",
            countryCode: "GB",
            observedAt: "2026-12-01",
            productCode: "1",
            productName: "Coffee",
            imageUrl: null,
          },
        ],
      });
    } finally {
      global.fetch = originalFetch;
    }
  });

  it("does not call Open Prices for an uncovered category", async () => {
    const fetchMock = jest.fn();
    const sources = createCatalogueSourceOperations(config, {
      fetch: fetchMock,
    });

    await expect(sources.loadCategoryPrices("travel-or-taxis")).resolves.toEqual(
      { ok: true, data: [] },
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("does not list supermarket grocery products for on-the-go or meals-out categories", async () => {
    const fetchMock = jest.fn();
    const sources = createCatalogueSourceOperations(config, {
      fetch: fetchMock,
    });

    await expect(
      sources.loadCategoryPrices("coffee-or-drinks-on-the-go"),
    ).resolves.toEqual({ ok: true, data: [] });
    await expect(sources.loadCategoryPrices("lunch-on-the-go")).resolves.toEqual(
      { ok: true, data: [] },
    );
    await expect(
      sources.loadCategoryPrices("takeaways-or-meals-out"),
    ).resolves.toEqual({ ok: true, data: [] });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
