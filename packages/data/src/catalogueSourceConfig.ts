import { DataAccessConfigError, type EnvMap } from "./supabaseConfig";

export type CatalogueSourcePublicConfig = {
  openFoodFactsBaseUrl: string;
  openPricesBaseUrl: string;
  userAgent: string;
};

const DEFAULT_OPEN_FOOD_FACTS_BASE_URL = "https://world.openfoodfacts.org";
const DEFAULT_OPEN_PRICES_BASE_URL = "https://prices.openfoodfacts.org/api";
const DEFAULT_USER_AGENT =
  "Unspent/0.1 (https://github.com/chris-proffyn/unspent)";

const FORBIDDEN_SOURCE_CREDENTIAL_KEYS = [
  "OPEN_PRICES_TOKEN",
  "OPEN_PRICES_API_KEY",
  "OPEN_PRICES_PASSWORD",
  "OPEN_FOOD_FACTS_PASSWORD",
  "OPEN_FOOD_FACTS_USER_ID",
  "NEXT_PUBLIC_OPEN_PRICES_TOKEN",
  "EXPO_PUBLIC_OPEN_PRICES_TOKEN",
  "NEXT_PUBLIC_OPEN_PRICES_API_KEY",
  "EXPO_PUBLIC_OPEN_PRICES_API_KEY",
];

function readFirstValue(env: EnvMap, keys: string[]): string | undefined {
  for (const key of keys) {
    const value = env[key]?.trim();
    if (value) {
      return value;
    }
  }
  return undefined;
}

function assertNoSourceCredentials(env: EnvMap): void {
  const present = FORBIDDEN_SOURCE_CREDENTIAL_KEYS.filter((key) =>
    Boolean(env[key]?.trim()),
  );

  if (present.length > 0) {
    throw new DataAccessConfigError(
      "Open Food Facts and Open Prices credentials must not be placed in client configuration.",
    );
  }
}

export function readCatalogueSourcePublicConfig(
  env: EnvMap = {},
): CatalogueSourcePublicConfig {
  assertNoSourceCredentials(env);

  return {
    openFoodFactsBaseUrl:
      readFirstValue(env, [
        "NEXT_PUBLIC_OPEN_FOOD_FACTS_BASE_URL",
        "EXPO_PUBLIC_OPEN_FOOD_FACTS_BASE_URL",
      ]) ?? DEFAULT_OPEN_FOOD_FACTS_BASE_URL,
    openPricesBaseUrl:
      readFirstValue(env, [
        "NEXT_PUBLIC_OPEN_PRICES_BASE_URL",
        "EXPO_PUBLIC_OPEN_PRICES_BASE_URL",
      ]) ?? DEFAULT_OPEN_PRICES_BASE_URL,
    userAgent:
      readFirstValue(env, [
        "NEXT_PUBLIC_CATALOGUE_USER_AGENT",
        "EXPO_PUBLIC_CATALOGUE_USER_AGENT",
      ]) ?? DEFAULT_USER_AGENT,
  };
}
