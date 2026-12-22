import { brandTokens } from "./tokens";

describe("brandTokens", () => {
  it("exposes the agreed Unspent palette", () => {
    expect(brandTokens).toEqual({
      primary: "#168667",
      secondary: "#D5F477",
      dark: "#203A34",
      light: "#F7F5EF",
      white: "#FFFFFF",
    });
  });
});
