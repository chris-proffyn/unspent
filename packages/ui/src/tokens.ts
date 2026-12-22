/**
 * Agreed Unspent brand colours mapped to shared token names.
 * These do not replace the fixed RSD semantic palette.
 */
export const brandTokens = {
  primary: "#168667",
  secondary: "#D5F477",
  dark: "#203A34",
  light: "#F7F5EF",
  white: "#FFFFFF",
} as const;

export type BrandTokenName = keyof typeof brandTokens;
