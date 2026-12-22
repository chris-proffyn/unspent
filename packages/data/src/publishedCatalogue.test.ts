import {
  buildCatalogueComparison,
  catalogueItemKey,
  dividePackPricePence,
  formatComparisonSummary,
  itemCodeFromCatalogueKey,
  streetPriceLabel,
  type PublishedCatalogueItem,
} from "./publishedCatalogue";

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
  notes: "Single online retailer example, not UK average; standard prices",
  displayOrder: 25,
  currency: "GBP",
};

describe("published catalogue helpers", () => {
  it("builds stable Unspent item keys", () => {
    expect(catalogueItemKey("Sn-001")).toBe("catalogue:Sn-001");
    expect(itemCodeFromCatalogueKey("catalogue:Sn-001")).toBe("Sn-001");
    expect(itemCodeFromCatalogueKey("off:123")).toBeNull();
  });

  it("labels estimate street prices as estimates", () => {
    expect(streetPriceLabel("Estimate")).toBe("Estimate");
    expect(streetPriceLabel("Listed single")).toBe("Default or estimate");
  });

  it("calculates the KitKat comparison from pack cost and equivalent units", () => {
    expect(dividePackPricePence(200, 4)).toBe(50);

    const comparison = buildCatalogueComparison(kitKat);
    expect(comparison).toEqual({
      streetPricePence: 129,
      streetPriceLabel: "Default or estimate",
      alternativePackPricePence: 200,
      equivalentUnitPricePence: 50,
      suggestedSavingPence: 79,
      suggestedSavingPercent: 61.2,
      comparisonAvailable: true,
    });
    expect(formatComparisonSummary(kitKat, comparison)).toEqual([
      "Default or estimate street price · £1.29",
      "Supermarket · 4 × 41.5g bars · £2.00",
      "Equivalent unit price · £0.50",
      "Illustrative saving · £0.79 · 61.2%",
    ]);
  });

  it("does not treat a missing street price as zero", () => {
    const comparison = buildCatalogueComparison({
      ...kitKat,
      streetPricePence: null,
    });

    expect(comparison.streetPricePence).toBeNull();
    expect(comparison.suggestedSavingPence).toBeNull();
    expect(comparison.comparisonAvailable).toBe(false);
  });

  it("does not present a positive saving when the alternative is not cheaper", () => {
    const comparison = buildCatalogueComparison({
      ...kitKat,
      alternativePackPricePence: 600,
      equivalentUnits: 4,
    });

    expect(comparison.equivalentUnitPricePence).toBe(150);
    expect(comparison.suggestedSavingPence).toBeNull();
    expect(comparison.suggestedSavingPercent).toBeNull();
  });
});
