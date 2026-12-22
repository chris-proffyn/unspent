import { isNonEmptyString } from "./index";

describe("isNonEmptyString", () => {
  it("accepts a trimmed non-empty string", () => {
    expect(isNonEmptyString("Unspent")).toBe(true);
  });

  it("rejects empty, whitespace, and non-string values", () => {
    expect(isNonEmptyString("")).toBe(false);
    expect(isNonEmptyString("   ")).toBe(false);
    expect(isNonEmptyString(null)).toBe(false);
  });
});
