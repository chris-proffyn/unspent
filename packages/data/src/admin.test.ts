import type { SupabaseClient } from "@supabase/supabase-js";
import {
  createAdminOperations,
  validateAdminCatalogueItem,
} from "./admin";
import { parseCatalogueImportCsv } from "./catalogueImport";
import {
  DEFAULT_QUESTIONNAIRE_DEFINITION,
  parseQuestionnaireDefinition,
} from "./questionnaireDefinition";

function createQuery(result: { data: unknown; error: unknown }) {
  const query: Record<string, unknown> = {};
  const chain = () => query;
  query.select = jest.fn(chain);
  query.insert = jest.fn(chain);
  query.update = jest.fn(chain);
  query.delete = jest.fn(chain);
  query.eq = jest.fn(chain);
  query.order = jest.fn(chain);
  query.limit = jest.fn(chain);
  query.maybeSingle = jest.fn().mockResolvedValue(result);
  query.single = jest.fn().mockResolvedValue(result);
  query.then = undefined;
  return query;
}

describe("admin helpers", () => {
  it("rejects unauthenticated admin access", async () => {
    const admin = createAdminOperations({} as SupabaseClient);
    await expect(admin.listAccounts("")).resolves.toEqual({
      ok: false,
      message: "Sign in to use the admin portal.",
    });
  });

  it("rejects a signed-in consumer", async () => {
    const client = {
      from: jest.fn(() =>
        createQuery({ data: null, error: null }),
      ),
    } as unknown as SupabaseClient;
    const admin = createAdminOperations(client);
    await expect(admin.listAccounts("user-1")).resolves.toEqual({
      ok: false,
      message: "Administrator access is required.",
    });
  });

  it("does not turn a missing catalogue price into zero", () => {
    expect(
      validateAdminCatalogueItem({
        itemCode: "Cf-001",
        categoryKey: "coffee-or-drinks-on-the-go",
        subcategory: null,
        displayName: "Latte",
        comparisonUnit: null,
        streetChannel: null,
        streetPricePence: null,
        streetPriceBasis: null,
        streetSource: null,
        alternativeChannel: null,
        alternativeDescription: null,
        alternativePackPricePence: null,
        equivalentUnits: null,
        alternativePriceBasis: null,
        comparisonType: null,
        alternativeSource: null,
        notes: null,
        displayOrder: 1,
      }),
    ).toEqual({
      ok: true,
      data: expect.objectContaining({ streetPricePence: null }),
    });
  });

  it("requires catalogue money to use integer pence", () => {
    expect(
      validateAdminCatalogueItem({
        itemCode: "Cf-001",
        categoryKey: "coffee-or-drinks-on-the-go",
        subcategory: null,
        displayName: "Latte",
        comparisonUnit: null,
        streetChannel: null,
        streetPricePence: 3.75,
        streetPriceBasis: null,
        streetSource: null,
        alternativeChannel: null,
        alternativeDescription: null,
        alternativePackPricePence: null,
        equivalentUnits: null,
        alternativePriceBasis: null,
        comparisonType: null,
        alternativeSource: null,
        notes: null,
        displayOrder: 1,
      }),
    ).toEqual({
      ok: false,
      message: "Enter the street price in whole pence, or leave it blank.",
    });
  });

  it("keeps a missing imported price missing", () => {
    const parsed = parseCatalogueImportCsv(
      "item_code,category_key,display_name,display_order,street_price_pence\nCf-099,coffee-or-drinks-on-the-go,Test drink,99,",
    );
    expect(parsed).toEqual({
      ok: true,
      rows: [
        expect.objectContaining({
          itemCode: "Cf-099",
          streetPricePence: null,
        }),
      ],
    });
  });

  it("does not invent unapproved questionnaire questions", () => {
    expect(
      parseQuestionnaireDefinition({
        ...DEFAULT_QUESTIONNAIRE_DEFINITION,
        goals: [
          ...DEFAULT_QUESTIONNAIRE_DEFINITION.goals,
          { key: "invented-goal", label: "Invented" },
        ],
      }),
    ).toBeNull();
  });
});
