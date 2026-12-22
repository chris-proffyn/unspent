import { DataAccessConfigError } from "./supabaseConfig";
import { readCatalogueSourcePublicConfig } from "./catalogueSourceConfig";

describe("readCatalogueSourcePublicConfig", () => {
  it("uses the approved public Open Food Facts and Open Prices endpoints", () => {
    expect(readCatalogueSourcePublicConfig({})).toEqual({
      openFoodFactsBaseUrl: "https://world.openfoodfacts.org",
      openPricesBaseUrl: "https://prices.openfoodfacts.org/api",
      userAgent: "Unspent/0.1 (https://github.com/chris-proffyn/unspent)",
    });
  });

  it("reads only public catalogue source configuration", () => {
    expect(
      readCatalogueSourcePublicConfig({
        NEXT_PUBLIC_OPEN_FOOD_FACTS_BASE_URL: "https://world.openfoodfacts.org",
        NEXT_PUBLIC_OPEN_PRICES_BASE_URL: "https://prices.openfoodfacts.org/api",
        NEXT_PUBLIC_CATALOGUE_USER_AGENT:
          "Unspent/0.1 (https://github.com/chris-proffyn/unspent)",
      }),
    ).toEqual({
      openFoodFactsBaseUrl: "https://world.openfoodfacts.org",
      openPricesBaseUrl: "https://prices.openfoodfacts.org/api",
      userAgent: "Unspent/0.1 (https://github.com/chris-proffyn/unspent)",
    });
  });

  it("rejects Open Prices credentials in client configuration", () => {
    expect(() =>
      readCatalogueSourcePublicConfig({
        OPEN_PRICES_TOKEN: "secret-token",
      }),
    ).toThrow(DataAccessConfigError);
    expect(() =>
      readCatalogueSourcePublicConfig({
        NEXT_PUBLIC_OPEN_PRICES_TOKEN: "public-secret-token",
      }),
    ).toThrow(
      "Open Food Facts and Open Prices credentials must not be placed in client configuration.",
    );
  });
});
