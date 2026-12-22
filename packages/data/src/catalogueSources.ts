import type { AuthResult } from "./auth";
import {
  CATALOGUE_CATEGORIES,
  categoryListsSourceProducts,
  type CatalogueCategory,
  type SourcePriceObservation,
} from "./cataloguePricing";
import type { CatalogueSourcePublicConfig } from "./catalogueSourceConfig";

export type CatalogueSourceClient = {
  fetch: typeof fetch;
};

const SOURCE_FAILURE =
  "Open Prices could not be loaded. Enter a price to continue.";

type OpenPriceItem = {
  price?: number;
  currency?: string;
  date?: string;
  product_code?: string;
  product?: {
    code?: string;
    product_name?: string;
    image_url?: string | null;
  };
  location?: {
    osm_address_country_code?: string;
  };
};

export function findCatalogueCategory(key: string): CatalogueCategory | null {
  return CATALOGUE_CATEGORIES.find((category) => category.key === key) ?? null;
}

export type OpenFoodFactsProduct = {
  productCode: string;
  productName: string | null;
  imageUrl: string | null;
};

function boundFetch(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<Response> {
  return fetch(input, init);
}

export function createCatalogueSourceOperations(
  config: CatalogueSourcePublicConfig,
  client: CatalogueSourceClient = { fetch: boundFetch },
) {
  return {
    async loadProductFromOpenFoodFacts(
      productCode: string,
    ): Promise<AuthResult<OpenFoodFactsProduct | null>> {
      const code = productCode.trim();
      if (!code) {
        return {
          ok: false,
          message: "Choose an item before loading product details.",
        };
      }

      const url = new URL(
        `${config.openFoodFactsBaseUrl}/api/v2/product/${encodeURIComponent(code)}.json`,
      );
      url.searchParams.set("fields", "code,product_name,image_url,image_front_url");

      try {
        const response = await client.fetch(url.toString(), {
          method: "GET",
          headers: {
            Accept: "application/json",
            "User-Agent": config.userAgent,
          },
        });

        if (!response.ok) {
          return {
            ok: false,
            message:
              "Open Food Facts could not be loaded. You can still enter a price.",
          };
        }

        const body = (await response.json()) as {
          status?: number;
          product?: {
            code?: string;
            product_name?: string;
            image_url?: string;
            image_front_url?: string;
          };
        };

        if (body.status !== 1 || !body.product) {
          return { ok: true, data: null };
        }

        return {
          ok: true,
          data: {
            productCode: body.product.code ?? code,
            productName: body.product.product_name?.trim() || null,
            imageUrl:
              body.product.image_front_url ?? body.product.image_url ?? null,
          },
        };
      } catch {
        return {
          ok: false,
          message:
            "Open Food Facts could not be loaded. You can still enter a price.",
        };
      }
    },

    async loadProductPrices(
      productCode: string,
    ): Promise<AuthResult<SourcePriceObservation[]>> {
      const code = productCode.trim();
      if (!code) {
        return {
          ok: false,
          message: "Choose an item before loading a price.",
        };
      }

      const url = new URL(`${config.openPricesBaseUrl}/v1/prices`);
      url.searchParams.set("product_code", code);
      url.searchParams.set("order_by", "-date");
      url.searchParams.set("size", "20");

      try {
        const response = await client.fetch(url.toString(), {
          method: "GET",
          headers: {
            Accept: "application/json",
            "User-Agent": config.userAgent,
          },
        });

        if (!response.ok) {
          return { ok: false, message: SOURCE_FAILURE };
        }

        const body = (await response.json()) as { items?: OpenPriceItem[] };
        return {
          ok: true,
          data: (body.items ?? [])
            .map(toObservation)
            .filter((item): item is SourcePriceObservation => item !== null),
        };
      } catch {
        return { ok: false, message: SOURCE_FAILURE };
      }
    },

    async loadCategoryPrices(
      categoryKey: string,
    ): Promise<AuthResult<SourcePriceObservation[]>> {
      const category = findCatalogueCategory(categoryKey);
      if (!category) {
        return {
          ok: false,
          message: "Choose a catalogue category, then try again.",
        };
      }

      if (!categoryListsSourceProducts(category) || !category.sourceCategoryTag) {
        return { ok: true, data: [] };
      }

      const url = new URL(`${config.openPricesBaseUrl}/v1/prices`);
      url.searchParams.set("currency", "GBP");
      url.searchParams.set("location__osm_address_country_code", "gb");
      url.searchParams.set(
        "product__categories_tags__contains",
        category.sourceCategoryTag,
      );
      url.searchParams.set("order_by", "-date");
      url.searchParams.set("size", "20");

      try {
        const response = await client.fetch(url.toString(), {
          method: "GET",
          headers: {
            Accept: "application/json",
            "User-Agent": config.userAgent,
          },
        });

        if (!response.ok) {
          return { ok: false, message: SOURCE_FAILURE };
        }

        const body = (await response.json()) as { items?: OpenPriceItem[] };
        return {
          ok: true,
          data: (body.items ?? [])
            .map(toObservation)
            .filter((item): item is SourcePriceObservation => item !== null),
        };
      } catch {
        return { ok: false, message: SOURCE_FAILURE };
      }
    },
  };
}

function toObservation(item: OpenPriceItem): SourcePriceObservation | null {
  if (
    typeof item.price !== "number" ||
    typeof item.currency !== "string" ||
    typeof item.date !== "string"
  ) {
    return null;
  }

  const productCode = item.product?.code ?? item.product_code;
  const productName = item.product?.product_name?.trim();
  if (!productCode || !productName) {
    return null;
  }

  return {
    amount: item.price,
    currency: item.currency,
    countryCode: item.location?.osm_address_country_code ?? null,
    observedAt: item.date,
    productCode,
    productName,
    imageUrl: item.product?.image_url ?? null,
  };
}
