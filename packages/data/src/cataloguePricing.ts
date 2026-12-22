import type { PriceProvenance } from "./catalogue";

export type CatalogueCategory = {
  key: string;
  label: string;
  sourceCategoryTag: string | null;
  listSourceProducts: boolean;
};

export const CATALOGUE_CATEGORIES: CatalogueCategory[] = [
  {
    key: "coffee-or-drinks-on-the-go",
    label: "Coffee or drinks on the go",
    sourceCategoryTag: "en:coffees",
    listSourceProducts: false,
  },
  {
    key: "snacks-and-treats",
    label: "Snacks and treats",
    sourceCategoryTag: "en:snacks",
    listSourceProducts: true,
  },
  {
    key: "lunch-on-the-go",
    label: "Lunch on the go",
    sourceCategoryTag: "en:sandwiches",
    listSourceProducts: false,
  },
  {
    key: "takeaways-or-meals-out",
    label: "Takeaways or meals out",
    sourceCategoryTag: "en:meals",
    listSourceProducts: false,
  },
  {
    key: "social-drinks",
    label: "Social drinks",
    sourceCategoryTag: "en:alcoholic-beverages",
    listSourceProducts: true,
  },
  {
    key: "travel-or-taxis",
    label: "Travel or taxis",
    sourceCategoryTag: null,
    listSourceProducts: false,
  },
  {
    key: "shopping",
    label: "Shopping",
    sourceCategoryTag: null,
    listSourceProducts: false,
  },
  {
    key: "entertainment",
    label: "Entertainment",
    sourceCategoryTag: null,
    listSourceProducts: false,
  },
  {
    key: "subscriptions",
    label: "Subscriptions",
    sourceCategoryTag: null,
    listSourceProducts: false,
  },
];

export function categoryListsSourceProducts(
  category: CatalogueCategory | null | undefined,
): boolean {
  return Boolean(category?.sourceCategoryTag && category.listSourceProducts);
}

export function categoryHasUnsuitableSourceProducts(
  category: CatalogueCategory | null | undefined,
): boolean {
  return Boolean(category?.sourceCategoryTag && !category.listSourceProducts);
}

export type SourcePriceObservation = {
  amount: number;
  currency: string;
  countryCode: string | null;
  observedAt: string;
  productCode: string;
  productName: string;
  imageUrl: string | null;
};

export type DisplayedPrice = {
  amountPence: number | null;
  provenance: PriceProvenance | null;
  label: "Default or estimate" | "Your price" | null;
  needsManualEntry: boolean;
  message: string | null;
};

const TWELVE_MONTHS_MS = 365 * 24 * 60 * 60 * 1000;

export function parseGbpToPence(input: string): number | null {
  const trimmed = input.trim().replace(/^£/, "");
  if (!/^\d+(\.\d{1,2})?$/.test(trimmed)) {
    return null;
  }

  const [pounds, fraction = ""] = trimmed.split(".");
  return Number(pounds) * 100 + Number((fraction + "00").slice(0, 2));
}

export function formatPenceAsGbp(amountPence: number): string {
  const pounds = Math.floor(amountPence / 100);
  const remainder = amountPence % 100;
  return `£${pounds}.${remainder.toString().padStart(2, "0")}`;
}

export function toPence(amount: number): number | null {
  if (!Number.isFinite(amount) || amount < 0) {
    return null;
  }

  const pence = Math.round(Number((amount * 100).toFixed(2)));
  return Number.isInteger(pence) ? pence : null;
}

export function isOlderThanTwelveMonths(
  observedAt: string,
  now = new Date(),
): boolean {
  const observed = new Date(observedAt);
  if (Number.isNaN(observed.getTime())) {
    return false;
  }

  return now.getTime() - observed.getTime() > TWELVE_MONTHS_MS;
}

function isUsableUkPrice(observation: SourcePriceObservation): boolean {
  return (
    observation.currency.toUpperCase() === "GBP" &&
    observation.countryCode?.toUpperCase() === "GB" &&
    toPence(observation.amount) !== null
  );
}

export function chooseMostRecentUkPrice(
  observations: SourcePriceObservation[],
): SourcePriceObservation | null {
  const usable = observations.filter(isUsableUkPrice);
  if (usable.length === 0) {
    return null;
  }

  return [...usable].sort(
    (left, right) =>
      new Date(right.observedAt).getTime() - new Date(left.observedAt).getTime(),
  )[0];
}

export function chooseDisplayedPrice(input: {
  observations: SourcePriceObservation[];
  sourceFailed: boolean;
  coveredBySources: boolean;
  sourceProductsUnsuitable?: boolean;
  userOverridePence: number | null;
}): DisplayedPrice {
  if (
    input.userOverridePence !== null &&
    Number.isInteger(input.userOverridePence) &&
    input.userOverridePence >= 0
  ) {
    return {
      amountPence: input.userOverridePence,
      provenance: "user_adjustment",
      label: "Your price",
      needsManualEntry: false,
      message: null,
    };
  }

  if (!input.coveredBySources) {
    return {
      amountPence: null,
      provenance: null,
      label: null,
      needsManualEntry: true,
      message: input.sourceProductsUnsuitable
        ? "No suitable default price is available. Enter a price."
        : "This category is not covered by Open Prices. Enter a price.",
    };
  }

  if (input.sourceFailed) {
    return {
      amountPence: null,
      provenance: null,
      label: null,
      needsManualEntry: true,
      message:
        "Open Prices could not be loaded. Enter a price to continue.",
    };
  }

  const usable = observationsUsable(input.observations);
  if (!usable) {
    return {
      amountPence: null,
      provenance: null,
      label: null,
      needsManualEntry: true,
      message: "No UK price is available. Enter a price.",
    };
  }

  const pence = toPence(usable.amount);
  return {
    amountPence: pence,
    provenance: "source_default",
    label: "Default or estimate",
    needsManualEntry: false,
    message: isOlderThanTwelveMonths(usable.observedAt)
      ? "This UK price is more than 12 months old. It is still shown as the default, and you can change it."
      : null,
  };
}

export function uniqueCatalogueItems(
  observations: SourcePriceObservation[],
): SourcePriceObservation[] {
  const byProduct = new Map<string, SourcePriceObservation[]>();

  for (const observation of observations) {
    const current = byProduct.get(observation.productCode) ?? [];
    current.push(observation);
    byProduct.set(observation.productCode, current);
  }

  return [...byProduct.values()]
    .map((group) => chooseMostRecentUkPrice(group) ?? group[0])
    .filter((item): item is SourcePriceObservation => Boolean(item));
}

function observationsUsable(
  observations: SourcePriceObservation[],
): SourcePriceObservation | null {
  const hasAnyPrice = observations.some((observation) =>
    Number.isFinite(observation.amount),
  );
  if (!hasAnyPrice) {
    return null;
  }

  const uk = chooseMostRecentUkPrice(observations);
  if (!uk) {
    return null;
  }

  return uk;
}
