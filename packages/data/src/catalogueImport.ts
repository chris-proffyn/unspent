import { CATALOGUE_CATEGORIES, parseGbpToPence } from "./cataloguePricing";

export type CatalogueImportRow = {
  itemCode: string;
  categoryKey: string;
  subcategory: string | null;
  displayName: string;
  comparisonUnit: string | null;
  streetChannel: string | null;
  streetPricePence: number | null;
  streetPriceBasis: string | null;
  streetSource: string | null;
  alternativeChannel: string | null;
  alternativeDescription: string | null;
  alternativePackPricePence: number | null;
  equivalentUnits: number | null;
  alternativePriceBasis: string | null;
  comparisonType: string | null;
  alternativeSource: string | null;
  notes: string | null;
  displayOrder: number;
};

export type CatalogueImportResult =
  | { ok: true; rows: CatalogueImportRow[] }
  | { ok: false; message: string };

const REQUIRED_HEADERS = [
  "item_code",
  "category_key",
  "display_name",
  "display_order",
] as const;

function splitCsvLine(line: string): string[] {
  const cells: string[] = [];
  let current = "";
  let quoted = false;

  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (character === '"') {
      if (quoted && line[index + 1] === '"') {
        current += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
      continue;
    }

    if (character === "," && !quoted) {
      cells.push(current.trim());
      current = "";
      continue;
    }

    current += character;
  }

  cells.push(current.trim());
  return cells;
}

function emptyToNull(value: string | undefined): string | null {
  const trimmed = value?.trim() ?? "";
  return trimmed ? trimmed : null;
}

export function parseCataloguePricePence(value: string | null): number | null | "invalid" {
  if (value === null) {
    return null;
  }

  if (/^\d+$/.test(value)) {
    return Number(value);
  }

  const parsed = parseGbpToPence(value);
  return parsed === null ? "invalid" : parsed;
}

export function parseCatalogueImportCsv(csv: string): CatalogueImportResult {
  const lines = csv
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length < 2) {
    return {
      ok: false,
      message: "The import file needs a header row and at least one item.",
    };
  }

  const headers = splitCsvLine(lines[0]).map((header) =>
    header.toLowerCase().replace(/\s+/g, "_"),
  );

  for (const required of REQUIRED_HEADERS) {
    if (!headers.includes(required)) {
      return {
        ok: false,
        message: `The import file is missing the ${required} column.`,
      };
    }
  }

  const rows: CatalogueImportRow[] = [];
  const seenCodes = new Set<string>();

  for (let lineNumber = 1; lineNumber < lines.length; lineNumber += 1) {
    const cells = splitCsvLine(lines[lineNumber]);
    const record: Record<string, string> = {};
    headers.forEach((header, index) => {
      record[header] = cells[index] ?? "";
    });

    const itemCode = record.item_code?.trim() ?? "";
    const categoryKey = record.category_key?.trim() ?? "";
    const displayName = record.display_name?.trim() ?? "";
    const displayOrder = Number(record.display_order);

    if (!itemCode || !displayName) {
      return {
        ok: false,
        message: `Row ${lineNumber + 1} needs an item code and display name.`,
      };
    }

    if (seenCodes.has(itemCode)) {
      return {
        ok: false,
        message: `The import file repeats item code ${itemCode}.`,
      };
    }
    seenCodes.add(itemCode);

    if (!CATALOGUE_CATEGORIES.some((category) => category.key === categoryKey)) {
      return {
        ok: false,
        message: `Row ${lineNumber + 1} uses a category that is not in the approved list.`,
      };
    }

    if (!Number.isInteger(displayOrder) || displayOrder < 0) {
      return {
        ok: false,
        message: `Row ${lineNumber + 1} needs a whole-number display order.`,
      };
    }

    const streetPrice = parseCataloguePricePence(
      emptyToNull(record.street_price_pence) ?? emptyToNull(record.street_price),
    );
    const alternativePrice = parseCataloguePricePence(
      emptyToNull(record.alternative_pack_price_pence) ??
        emptyToNull(record.alternative_price),
    );

    if (streetPrice === "invalid" || alternativePrice === "invalid") {
      return {
        ok: false,
        message: `Row ${lineNumber + 1} has a price that is not a valid amount.`,
      };
    }

    const equivalentUnitsRaw = emptyToNull(record.equivalent_units);
    const equivalentUnits =
      equivalentUnitsRaw === null ? null : Number(equivalentUnitsRaw);
    if (
      equivalentUnits !== null &&
      (!Number.isFinite(equivalentUnits) || equivalentUnits <= 0)
    ) {
      return {
        ok: false,
        message: `Row ${lineNumber + 1} has an equivalent units value that is not valid.`,
      };
    }

    rows.push({
      itemCode,
      categoryKey,
      subcategory: emptyToNull(record.subcategory),
      displayName,
      comparisonUnit: emptyToNull(record.comparison_unit),
      streetChannel: emptyToNull(record.street_channel),
      streetPricePence: streetPrice,
      streetPriceBasis: emptyToNull(record.street_price_basis),
      streetSource: emptyToNull(record.street_source),
      alternativeChannel: emptyToNull(record.alternative_channel),
      alternativeDescription: emptyToNull(record.alternative_description),
      alternativePackPricePence: alternativePrice,
      equivalentUnits,
      alternativePriceBasis: emptyToNull(record.alternative_price_basis),
      comparisonType: emptyToNull(record.comparison_type),
      alternativeSource: emptyToNull(record.alternative_source),
      notes: emptyToNull(record.notes),
      displayOrder,
    });
  }

  return { ok: true, rows };
}
