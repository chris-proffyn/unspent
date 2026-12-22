import {
  CATALOGUE_CATEGORIES,
  categoryHasUnsuitableSourceProducts,
  categoryListsSourceProducts,
  chooseDisplayedPrice,
  chooseMostRecentUkPrice,
  formatPenceAsGbp,
  isOlderThanTwelveMonths,
  parseGbpToPence,
  toPence,
  type SourcePriceObservation,
} from "./cataloguePricing";

const recentUk: SourcePriceObservation = {
  amount: 3.2,
  currency: "GBP",
  countryCode: "GB",
  observedAt: "2026-12-01",
  productCode: "1",
  productName: "Coffee",
  imageUrl: null,
};

const olderUk: SourcePriceObservation = {
  ...recentUk,
  amount: 2.5,
  observedAt: "2024-01-01",
};

const french: SourcePriceObservation = {
  ...recentUk,
  amount: 4,
  currency: "EUR",
  countryCode: "FR",
  observedAt: "2026-12-20",
};

describe("catalogue pricing", () => {
  it("does not list supermarket grocery products for on-the-go or meals-out categories", () => {
    const coffee = CATALOGUE_CATEGORIES.find(
      (category) => category.key === "coffee-or-drinks-on-the-go",
    );
    const lunch = CATALOGUE_CATEGORIES.find(
      (category) => category.key === "lunch-on-the-go",
    );
    const takeaways = CATALOGUE_CATEGORIES.find(
      (category) => category.key === "takeaways-or-meals-out",
    );
    const snacks = CATALOGUE_CATEGORIES.find(
      (category) => category.key === "snacks-and-treats",
    );

    expect(categoryHasUnsuitableSourceProducts(coffee)).toBe(true);
    expect(categoryListsSourceProducts(coffee)).toBe(false);
    expect(categoryHasUnsuitableSourceProducts(lunch)).toBe(true);
    expect(categoryHasUnsuitableSourceProducts(takeaways)).toBe(true);
    expect(categoryListsSourceProducts(snacks)).toBe(true);
  });

  it("stores money as whole pence", () => {
    expect(toPence(3.2)).toBe(320);
    expect(toPence(-1)).toBeNull();
    expect(parseGbpToPence("3.20")).toBe(320);
    expect(parseGbpToPence("0")).toBe(0);
    expect(parseGbpToPence("3.2.0")).toBeNull();
    expect(formatPenceAsGbp(320)).toBe("£3.20");
  });

  it("uses the most recent UK price, including one older than 12 months", () => {
    expect(chooseMostRecentUkPrice([olderUk, recentUk, french])).toEqual(
      recentUk,
    );
    expect(isOlderThanTwelveMonths("2020-01-01", new Date("2026-12-22"))).toBe(
      true,
    );
    expect(
      chooseDisplayedPrice({
        observations: [olderUk],
        sourceFailed: false,
        coveredBySources: true,
        userOverridePence: null,
      }).provenance,
    ).toBe("source_default");
  });

  it("does not invent a default from non-UK prices or a failed source", () => {
    expect(
      chooseDisplayedPrice({
        observations: [french],
        sourceFailed: false,
        coveredBySources: true,
        userOverridePence: null,
      }),
    ).toMatchObject({
      amountPence: null,
      needsManualEntry: true,
      message: "No UK price is available. Enter a price.",
    });
    expect(
      chooseDisplayedPrice({
        observations: [],
        sourceFailed: true,
        coveredBySources: true,
        userOverridePence: null,
      }).message,
    ).toBe("Open Prices could not be loaded. Enter a price to continue.");
  });

  it("does not invent a default for an uncovered category", () => {
    expect(
      chooseDisplayedPrice({
        observations: [],
        sourceFailed: false,
        coveredBySources: false,
        userOverridePence: null,
      }).message,
    ).toBe("This category is not covered by Open Prices. Enter a price.");
  });

  it("asks for a price when source products are unsuitable for the category", () => {
    expect(
      chooseDisplayedPrice({
        observations: [],
        sourceFailed: false,
        coveredBySources: false,
        sourceProductsUnsuitable: true,
        userOverridePence: null,
      }).message,
    ).toBe("No suitable default price is available. Enter a price.");
  });

  it("lets a user price override the source default", () => {
    expect(
      chooseDisplayedPrice({
        observations: [recentUk],
        sourceFailed: false,
        coveredBySources: true,
        userOverridePence: 280,
      }),
    ).toEqual({
      amountPence: 280,
      provenance: "user_adjustment",
      label: "Your price",
      needsManualEntry: false,
      message: null,
    });
  });
});
