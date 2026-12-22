import {
  calculateRecordedAmount,
  checkMultipackRecording,
  isAllowedEventDate,
} from "./recording";

describe("recording amount rules", () => {
  it("records an avoided purchase as the expected spend", () => {
    expect(
      calculateRecordedAmount({
        eventKind: "avoided_purchase",
        expectedSpendPence: 129,
        actualSpendPence: 0,
      }),
    ).toEqual({ ok: true, data: 129 });
  });

  it("records a lower-cost alternative as the positive difference", () => {
    expect(
      calculateRecordedAmount({
        eventKind: "lower_cost_alternative",
        expectedSpendPence: 129,
        actualSpendPence: 50,
      }),
    ).toEqual({ ok: true, data: 79 });
  });

  it("does not record a zero or negative difference", () => {
    expect(
      calculateRecordedAmount({
        eventKind: "lower_cost_alternative",
        expectedSpendPence: 129,
        actualSpendPence: 129,
      }),
    ).toEqual({
      ok: false,
      message: "This amount is not a saving. Change the amounts and try again.",
    });
  });

  it("allows today or an earlier date and rejects a future date", () => {
    expect(isAllowedEventDate("2026-12-22", "2026-12-22")).toBe(true);
    expect(isAllowedEventDate("2026-12-21", "2026-12-22")).toBe(true);
    expect(isAllowedEventDate("2026-12-23", "2026-12-22")).toBe(false);
  });

  it("requires a comparable quantity before recording a multipack saving", () => {
    expect(
      checkMultipackRecording({
        eventKind: "lower_cost_alternative",
        equivalentUnits: 4,
        comparableQuantityConfirmed: false,
        benefitBasis: "unit_use",
        existingBenefitBases: [],
      }),
    ).toEqual({
      ok: false,
      message: "Confirm a comparable quantity before recording this saving.",
    });
  });

  it("does not count the same multipack benefit twice", () => {
    expect(
      checkMultipackRecording({
        eventKind: "lower_cost_alternative",
        equivalentUnits: 4,
        comparableQuantityConfirmed: true,
        benefitBasis: "unit_use",
        existingBenefitBases: ["pack_purchase"],
      }),
    ).toEqual({
      ok: false,
      message:
        "This saving is already recorded for the pack or its contents. It is not recorded again.",
    });
  });
});
