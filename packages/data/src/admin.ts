import type { SupabaseClient } from "@supabase/supabase-js";
import type { AuthResult } from "./auth";
import { CATALOGUE_CATEGORIES } from "./cataloguePricing";
import {
  parseCatalogueImportCsv,
  type CatalogueImportRow,
} from "./catalogueImport";
import {
  parseQuestionnaireDefinition,
  type QuestionnaireDefinition,
} from "./questionnaireDefinition";

export type AdminAccount = {
  id: string;
  email: string | null;
  createdAt: string;
  disabledAt: string | null;
  isAdmin: boolean;
};

export type AdminSystemCounts = {
  registeredAccounts: number;
  disabledAccounts: number;
  publishedCatalogueItems: number;
  questionnaireInProgress: number;
  questionnaireCompleted: number;
  questionnaireDismissed: number;
  recentAdminActions: number;
};

export type AdminAuditEvent = {
  id: string;
  actorId: string;
  action: string;
  targetType: string;
  targetId: string | null;
  summary: string;
  createdAt: string;
};

export type AdminCatalogueItem = {
  id: string;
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
  currency: "GBP";
  status: "published" | "retired";
};

export type AdminCatalogueItemInput = Omit<
  AdminCatalogueItem,
  "id" | "currency" | "status"
> & {
  status?: "published" | "retired";
};

const ADMIN_FAILURE = "This admin action could not be completed. Try again.";
const ADMIN_DENIED = "Administrator access is required.";
const CATALOGUE_COLUMNS =
  "id, item_code, category_key, subcategory, display_name, comparison_unit, street_channel, street_price_pence, street_price_basis, street_source, alternative_channel, alternative_description, alternative_pack_price_pence, equivalent_units, alternative_price_basis, comparison_type, alternative_source, notes, display_order, currency, status";

function requireUserId(userId: string): AuthResult<string> {
  if (!userId.trim()) {
    return { ok: false, message: "Sign in to use the admin portal." };
  }
  return { ok: true, data: userId };
}

function asIntegerPence(value: number | null): number | null | "invalid" {
  if (value === null) {
    return null;
  }
  if (!Number.isInteger(value) || value < 0) {
    return "invalid";
  }
  return value;
}

function toAdminCatalogueItem(row: Record<string, unknown>): AdminCatalogueItem {
  return {
    id: String(row.id),
    itemCode: String(row.item_code),
    categoryKey: String(row.category_key),
    subcategory: (row.subcategory as string | null) ?? null,
    displayName: String(row.display_name),
    comparisonUnit: (row.comparison_unit as string | null) ?? null,
    streetChannel: (row.street_channel as string | null) ?? null,
    streetPricePence:
      row.street_price_pence === null || row.street_price_pence === undefined
        ? null
        : Number(row.street_price_pence),
    streetPriceBasis: (row.street_price_basis as string | null) ?? null,
    streetSource: (row.street_source as string | null) ?? null,
    alternativeChannel: (row.alternative_channel as string | null) ?? null,
    alternativeDescription:
      (row.alternative_description as string | null) ?? null,
    alternativePackPricePence:
      row.alternative_pack_price_pence === null ||
      row.alternative_pack_price_pence === undefined
        ? null
        : Number(row.alternative_pack_price_pence),
    equivalentUnits:
      row.equivalent_units === null || row.equivalent_units === undefined
        ? null
        : Number(row.equivalent_units),
    alternativePriceBasis: (row.alternative_price_basis as string | null) ?? null,
    comparisonType: (row.comparison_type as string | null) ?? null,
    alternativeSource: (row.alternative_source as string | null) ?? null,
    notes: (row.notes as string | null) ?? null,
    displayOrder: Number(row.display_order),
    currency: "GBP",
    status: row.status === "retired" ? "retired" : "published",
  };
}

function catalogueWritePayload(input: AdminCatalogueItemInput) {
  return {
    item_code: input.itemCode.trim(),
    category_key: input.categoryKey.trim(),
    subcategory: input.subcategory,
    display_name: input.displayName.trim(),
    comparison_unit: input.comparisonUnit,
    street_channel: input.streetChannel,
    street_price_pence: input.streetPricePence,
    street_price_basis: input.streetPriceBasis,
    street_source: input.streetSource,
    alternative_channel: input.alternativeChannel,
    alternative_description: input.alternativeDescription,
    alternative_pack_price_pence: input.alternativePackPricePence,
    equivalent_units: input.equivalentUnits,
    alternative_price_basis: input.alternativePriceBasis,
    comparison_type: input.comparisonType,
    alternative_source: input.alternativeSource,
    notes: input.notes,
    display_order: input.displayOrder,
    currency: "GBP",
    status: input.status ?? "published",
  };
}

export function validateAdminCatalogueItem(
  input: AdminCatalogueItemInput,
): AuthResult<AdminCatalogueItemInput> {
  if (!input.itemCode.trim() || !input.displayName.trim()) {
    return {
      ok: false,
      message: "Enter an item code and display name, then try again.",
    };
  }

  if (
    !CATALOGUE_CATEGORIES.some((category) => category.key === input.categoryKey)
  ) {
    return {
      ok: false,
      message: "Choose one of the approved spending categories.",
    };
  }

  if (asIntegerPence(input.streetPricePence) === "invalid") {
    return {
      ok: false,
      message: "Enter the street price in whole pence, or leave it blank.",
    };
  }

  if (asIntegerPence(input.alternativePackPricePence) === "invalid") {
    return {
      ok: false,
      message: "Enter the alternative price in whole pence, or leave it blank.",
    };
  }

  if (!Number.isInteger(input.displayOrder) || input.displayOrder < 0) {
    return {
      ok: false,
      message: "Enter a whole-number display order.",
    };
  }

  return { ok: true, data: input };
}

export function createAdminOperations(client: SupabaseClient) {
  async function requireAdmin(userId: string): Promise<AuthResult<string>> {
    const signedIn = requireUserId(userId);
    if (!signedIn.ok) {
      return signedIn;
    }

    const role = await client
      .from("admin_roles")
      .select("user_id")
      .eq("user_id", userId)
      .maybeSingle();

    if (role.error || !role.data) {
      return { ok: false, message: ADMIN_DENIED };
    }

    return signedIn;
  }

  async function writeAudit(
    actorId: string,
    action: string,
    targetType: string,
    targetId: string | null,
    summary: string,
  ): Promise<void> {
    await client.from("admin_audit_events").insert({
      actor_id: actorId,
      action,
      target_type: targetType,
      target_id: targetId,
      summary,
    });
  }

  return {
    async isAdministrator(userId: string): Promise<AuthResult<boolean>> {
      const signedIn = requireUserId(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const role = await client
          .from("admin_roles")
          .select("user_id")
          .eq("user_id", userId)
          .maybeSingle();

        if (role.error) {
          return { ok: false, message: ADMIN_FAILURE };
        }

        return { ok: true, data: Boolean(role.data) };
      } catch {
        return { ok: false, message: ADMIN_FAILURE };
      }
    },

    async isAccountDisabled(userId: string): Promise<AuthResult<boolean>> {
      const signedIn = requireUserId(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const profile = await client
          .from("profiles")
          .select("disabled_at")
          .eq("id", userId)
          .maybeSingle();

        if (profile.error) {
          return { ok: false, message: ADMIN_FAILURE };
        }

        return { ok: true, data: Boolean(profile.data?.disabled_at) };
      } catch {
        return { ok: false, message: ADMIN_FAILURE };
      }
    },

    async listAccounts(
      userId: string,
      query = "",
    ): Promise<AuthResult<AdminAccount[]>> {
      const admin = await requireAdmin(userId);
      if (!admin.ok) {
        return admin;
      }

      try {
        const profiles = await client
          .from("profiles")
          .select("id, email, created_at, disabled_at")
          .order("created_at", { ascending: false });
        const roles = await client.from("admin_roles").select("user_id");

        if (profiles.error || roles.error) {
          return { ok: false, message: ADMIN_FAILURE };
        }

        const adminIds = new Set(
          (roles.data ?? []).map((row) => String(row.user_id)),
        );
        const needle = query.trim().toLowerCase();
        const accounts = (profiles.data ?? [])
          .map((row) => ({
            id: String(row.id),
            email: (row.email as string | null) ?? null,
            createdAt: String(row.created_at),
            disabledAt: (row.disabled_at as string | null) ?? null,
            isAdmin: adminIds.has(String(row.id)),
          }))
          .filter((account) => {
            if (!needle) {
              return true;
            }
            return (
              account.id.toLowerCase().includes(needle) ||
              (account.email ?? "").toLowerCase().includes(needle)
            );
          });

        return { ok: true, data: accounts };
      } catch {
        return { ok: false, message: ADMIN_FAILURE };
      }
    },

    async setAccountDisabled(
      userId: string,
      accountId: string,
      disabled: boolean,
    ): Promise<AuthResult<null>> {
      const admin = await requireAdmin(userId);
      if (!admin.ok) {
        return admin;
      }

      try {
        const result = await client
          .from("profiles")
          .update({ disabled_at: disabled ? new Date().toISOString() : null })
          .eq("id", accountId);

        if (result.error) {
          return { ok: false, message: ADMIN_FAILURE };
        }

        await writeAudit(
          userId,
          disabled ? "disable_account" : "enable_account",
          "account",
          accountId,
          disabled ? "Disabled an account." : "Enabled an account.",
        );
        return { ok: true, data: null };
      } catch {
        return { ok: false, message: ADMIN_FAILURE };
      }
    },

    async setAdministrator(
      userId: string,
      accountId: string,
      grant: boolean,
    ): Promise<AuthResult<null>> {
      const admin = await requireAdmin(userId);
      if (!admin.ok) {
        return admin;
      }

      try {
        const result = grant
          ? await client.from("admin_roles").insert({
              user_id: accountId,
              granted_by: userId,
            })
          : await client.from("admin_roles").delete().eq("user_id", accountId);

        if (result.error) {
          return { ok: false, message: ADMIN_FAILURE };
        }

        await writeAudit(
          userId,
          grant ? "grant_admin" : "revoke_admin",
          "account",
          accountId,
          grant
            ? "Granted administrator access."
            : "Revoked administrator access.",
        );
        return { ok: true, data: null };
      } catch {
        return { ok: false, message: ADMIN_FAILURE };
      }
    },

    async loadSystemCounts(
      userId: string,
    ): Promise<AuthResult<AdminSystemCounts>> {
      const admin = await requireAdmin(userId);
      if (!admin.ok) {
        return admin;
      }

      try {
        const result = await client.rpc("admin_system_counts");
        if (result.error || !result.data?.[0]) {
          return {
            ok: false,
            message: "The admin counts could not be loaded. Try again.",
          };
        }

        const row = result.data[0] as Record<string, number>;
        return {
          ok: true,
          data: {
            registeredAccounts: Number(row.registered_accounts),
            disabledAccounts: Number(row.disabled_accounts),
            publishedCatalogueItems: Number(row.published_catalogue_items),
            questionnaireInProgress: Number(row.questionnaire_in_progress),
            questionnaireCompleted: Number(row.questionnaire_completed),
            questionnaireDismissed: Number(row.questionnaire_dismissed),
            recentAdminActions: Number(row.recent_admin_actions),
          },
        };
      } catch {
        return {
          ok: false,
          message: "The admin counts could not be loaded. Try again.",
        };
      }
    },

    async listAuditEvents(
      userId: string,
    ): Promise<AuthResult<AdminAuditEvent[]>> {
      const admin = await requireAdmin(userId);
      if (!admin.ok) {
        return admin;
      }

      try {
        const result = await client
          .from("admin_audit_events")
          .select("id, actor_id, action, target_type, target_id, summary, created_at")
          .order("created_at", { ascending: false })
          .limit(50);

        if (result.error) {
          return { ok: false, message: ADMIN_FAILURE };
        }

        return {
          ok: true,
          data: (result.data ?? []).map((row) => ({
            id: String(row.id),
            actorId: String(row.actor_id),
            action: String(row.action),
            targetType: String(row.target_type),
            targetId: (row.target_id as string | null) ?? null,
            summary: String(row.summary),
            createdAt: String(row.created_at),
          })),
        };
      } catch {
        return { ok: false, message: ADMIN_FAILURE };
      }
    },

    async listCatalogueItems(
      userId: string,
    ): Promise<AuthResult<AdminCatalogueItem[]>> {
      const admin = await requireAdmin(userId);
      if (!admin.ok) {
        return admin;
      }

      try {
        const result = await client
          .from("catalogue_items")
          .select(CATALOGUE_COLUMNS)
          .order("display_order", { ascending: true });

        if (result.error) {
          return { ok: false, message: ADMIN_FAILURE };
        }

        return {
          ok: true,
          data: (result.data ?? []).map((row) =>
            toAdminCatalogueItem(row as Record<string, unknown>),
          ),
        };
      } catch {
        return { ok: false, message: ADMIN_FAILURE };
      }
    },

    async saveCatalogueItem(
      userId: string,
      input: AdminCatalogueItemInput,
    ): Promise<AuthResult<AdminCatalogueItem>> {
      const admin = await requireAdmin(userId);
      if (!admin.ok) {
        return admin;
      }

      const valid = validateAdminCatalogueItem(input);
      if (!valid.ok) {
        return valid;
      }

      try {
        const existing = await client
          .from("catalogue_items")
          .select("id")
          .eq("item_code", input.itemCode.trim())
          .maybeSingle();

        const payload = catalogueWritePayload(input);
        const result = existing.data
          ? await client
              .from("catalogue_items")
              .update(payload)
              .eq("item_code", input.itemCode.trim())
              .select(CATALOGUE_COLUMNS)
              .single()
          : await client
              .from("catalogue_items")
              .insert(payload)
              .select(CATALOGUE_COLUMNS)
              .single();

        if (result.error || !result.data) {
          return { ok: false, message: ADMIN_FAILURE };
        }

        await writeAudit(
          userId,
          existing.data ? "update_catalogue_item" : "create_catalogue_item",
          "catalogue_item",
          input.itemCode.trim(),
          existing.data
            ? `Updated catalogue item ${input.itemCode.trim()}.`
            : `Created catalogue item ${input.itemCode.trim()}.`,
        );

        return {
          ok: true,
          data: toAdminCatalogueItem(result.data as Record<string, unknown>),
        };
      } catch {
        return { ok: false, message: ADMIN_FAILURE };
      }
    },

    async retireCatalogueItem(
      userId: string,
      itemCode: string,
    ): Promise<AuthResult<null>> {
      const admin = await requireAdmin(userId);
      if (!admin.ok) {
        return admin;
      }

      try {
        const result = await client
          .from("catalogue_items")
          .update({ status: "retired" })
          .eq("item_code", itemCode.trim());

        if (result.error) {
          return { ok: false, message: ADMIN_FAILURE };
        }

        await writeAudit(
          userId,
          "retire_catalogue_item",
          "catalogue_item",
          itemCode.trim(),
          `Retired catalogue item ${itemCode.trim()}.`,
        );
        return { ok: true, data: null };
      } catch {
        return { ok: false, message: ADMIN_FAILURE };
      }
    },

    async importCatalogueCsv(
      userId: string,
      csv: string,
    ): Promise<AuthResult<number>> {
      const admin = await requireAdmin(userId);
      if (!admin.ok) {
        return admin;
      }

      const parsed = parseCatalogueImportCsv(csv);
      if (!parsed.ok) {
        return parsed;
      }

      try {
        for (const row of parsed.rows) {
          const saved = await this.saveCatalogueItem(userId, {
            ...row,
            status: "published",
          });
          if (!saved.ok) {
            return saved;
          }
        }

        await writeAudit(
          userId,
          "import_catalogue",
          "catalogue",
          null,
          `Imported ${parsed.rows.length} catalogue items.`,
        );
        return { ok: true, data: parsed.rows.length };
      } catch {
        return { ok: false, message: ADMIN_FAILURE };
      }
    },

    async loadQuestionnaireDefinition(
      userId: string,
    ): Promise<AuthResult<QuestionnaireDefinition>> {
      const signedIn = requireUserId(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const result = await client
          .from("questionnaire_definitions")
          .select("content")
          .eq("id", "current")
          .maybeSingle();

        if (result.error || !result.data) {
          return {
            ok: false,
            message:
              "The questionnaire could not be loaded. Check your connection and try again.",
          };
        }

        const parsed = parseQuestionnaireDefinition(result.data.content);
        if (!parsed) {
          return {
            ok: false,
            message: "The questionnaire definition is not valid.",
          };
        }

        return { ok: true, data: parsed };
      } catch {
        return {
          ok: false,
          message:
            "The questionnaire could not be loaded. Check your connection and try again.",
        };
      }
    },

    async saveQuestionnaireDefinition(
      userId: string,
      definition: QuestionnaireDefinition,
    ): Promise<AuthResult<QuestionnaireDefinition>> {
      const admin = await requireAdmin(userId);
      if (!admin.ok) {
        return admin;
      }

      const parsed = parseQuestionnaireDefinition(definition);
      if (!parsed) {
        return {
          ok: false,
          message:
            "Keep the approved questionnaire questions and option keys. Labels and helper text can be changed.",
        };
      }

      try {
        const result = await client
          .from("questionnaire_definitions")
          .update({ content: parsed, updated_by: userId })
          .eq("id", "current")
          .select("content")
          .single();

        if (result.error) {
          return { ok: false, message: ADMIN_FAILURE };
        }

        await writeAudit(
          userId,
          "update_questionnaire_definition",
          "questionnaire_definition",
          "current",
          "Updated the questionnaire definition.",
        );
        return { ok: true, data: parsed };
      } catch {
        return { ok: false, message: ADMIN_FAILURE };
      }
    },
  };
}

export type { CatalogueImportRow };
