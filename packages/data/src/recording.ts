import type { SupabaseClient } from "@supabase/supabase-js";
import type { AuthResult } from "./auth";
import {
  createPotOperations,
  type AllocationReduction,
} from "./pots";

export type RecordingKind = "avoided_purchase" | "lower_cost_alternative";
export type BenefitBasis = "avoided" | "pack_purchase" | "unit_use";
export type RecordingProvenance =
  | "source_default"
  | "user_adjustment"
  | "manual_entry"
  | "estimate";

export type RecordedEvent = {
  id: string;
  userId: string;
  submissionKey: string;
  itemKey: string | null;
  itemCode: string | null;
  displayName: string;
  categoryKey: string | null;
  eventKind: RecordingKind;
  quantity: number;
  currency: "GBP";
  calculationMethod: RecordingKind;
  provenance: RecordingProvenance;
  expectedSpendPence: number;
  actualSpendPence: number;
  confirmedAmountPence: number;
  comparisonInputs: Record<string, unknown>;
  benefitBasis: BenefitBasis;
  comparableQuantityConfirmed: boolean;
  eventDate: string;
  includedInAccountTransfer: boolean;
  createdAt: string;
  updatedAt: string;
};

export type RecordEventInput = {
  submissionKey: string;
  itemKey: string | null;
  itemCode: string | null;
  displayName: string;
  categoryKey: string | null;
  eventKind: RecordingKind;
  quantity: number;
  provenance: RecordingProvenance;
  expectedSpendPence: number;
  actualSpendPence: number;
  comparisonInputs: Record<string, unknown>;
  benefitBasis: BenefitBasis;
  comparableQuantityConfirmed: boolean;
  equivalentUnits: number | null;
  eventDate: string;
  confirmRepeat: boolean;
};

type RecordedEventRow = {
  id: string;
  user_id: string;
  submission_key: string;
  item_key: string | null;
  item_code: string | null;
  display_name: string;
  category_key: string | null;
  event_kind: string;
  quantity: number | string;
  currency: string;
  calculation_method: string;
  provenance: string;
  expected_spend_pence: number;
  actual_spend_pence: number;
  confirmed_amount_pence: number;
  comparison_inputs: Record<string, unknown> | null;
  benefit_basis: string;
  comparable_quantity_confirmed: boolean;
  event_date: string;
  included_in_account_transfer: boolean;
  created_at: string;
  updated_at: string;
};

const RECORDED_EVENT_COLUMNS =
  "id, user_id, submission_key, item_key, item_code, display_name, category_key, event_kind, quantity, currency, calculation_method, provenance, expected_spend_pence, actual_spend_pence, confirmed_amount_pence, comparison_inputs, benefit_basis, comparable_quantity_confirmed, event_date, included_in_account_transfer, created_at, updated_at";

const NOT_A_SAVING =
  "This amount is not a saving. Change the amounts and try again.";
const TRANSFER_LOCKED =
  "This event is included in an account transfer, so it cannot be changed.";
const REPEAT_CONFIRM =
  "You have already recorded this item. Confirm if you want to record it again.";
const MULTIPACK_CONFIRM =
  "Confirm a comparable quantity before recording this saving.";
const DOUBLE_COUNT =
  "This saving is already recorded for the pack or its contents. It is not recorded again.";

function mapRecordingFailure(
  error: unknown,
  kind: "load" | "save",
): AuthResult<never> {
  const fallback =
    kind === "save"
      ? "Your recorded amount could not be saved. Check your connection and try again."
      : "Your recorded amounts could not be loaded. Check your connection and try again.";
  const message =
    error instanceof Error
      ? error.message
      : typeof error === "object" &&
          error !== null &&
          "message" in error &&
          typeof error.message === "string"
        ? error.message
        : "";
  const lowered = message.toLowerCase();
  if (
    !message ||
    lowered.includes("service_role") ||
    lowered.includes("eyj") ||
    lowered.includes("network") ||
    lowered.includes("fetch")
  ) {
    return { ok: false, message: fallback };
  }

  return { ok: false, message: fallback };
}

export function localToday(now = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isAllowedEventDate(
  eventDate: string,
  today = localToday(),
): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(eventDate) && eventDate <= today;
}

export function calculateRecordedAmount(input: {
  eventKind: RecordingKind;
  expectedSpendPence: number;
  actualSpendPence: number;
}): AuthResult<number> {
  if (
    !Number.isInteger(input.expectedSpendPence) ||
    !Number.isInteger(input.actualSpendPence) ||
    input.expectedSpendPence < 0 ||
    input.actualSpendPence < 0
  ) {
    return {
      ok: false,
      message: "Enter amounts in whole pence.",
    };
  }

  if (input.eventKind === "avoided_purchase") {
    if (input.actualSpendPence !== 0) {
      return {
        ok: false,
        message:
          "An avoided purchase records the amount you did not spend. Actual spend is zero.",
      };
    }

    if (input.expectedSpendPence <= 0) {
      return { ok: false, message: NOT_A_SAVING };
    }

    return { ok: true, data: input.expectedSpendPence };
  }

  const difference = input.expectedSpendPence - input.actualSpendPence;
  if (difference <= 0) {
    return { ok: false, message: NOT_A_SAVING };
  }

  return { ok: true, data: difference };
}

export function checkMultipackRecording(input: {
  eventKind: RecordingKind;
  equivalentUnits: number | null;
  comparableQuantityConfirmed: boolean;
  benefitBasis: BenefitBasis;
  existingBenefitBases: BenefitBasis[];
}): AuthResult<true> {
  if (input.eventKind === "avoided_purchase") {
    return { ok: true, data: true };
  }

  if (
    input.equivalentUnits !== null &&
    input.equivalentUnits > 1 &&
    !input.comparableQuantityConfirmed
  ) {
    return { ok: false, message: MULTIPACK_CONFIRM };
  }

  const conflicting =
    (input.benefitBasis === "pack_purchase" &&
      input.existingBenefitBases.includes("unit_use")) ||
    (input.benefitBasis === "unit_use" &&
      input.existingBenefitBases.includes("pack_purchase"));

  if (conflicting) {
    return { ok: false, message: DOUBLE_COUNT };
  }

  return { ok: true, data: true };
}

function toRecordedEvent(row: RecordedEventRow): RecordedEvent {
  return {
    id: row.id,
    userId: row.user_id,
    submissionKey: row.submission_key,
    itemKey: row.item_key,
    itemCode: row.item_code,
    displayName: row.display_name,
    categoryKey: row.category_key,
    eventKind:
      row.event_kind === "lower_cost_alternative"
        ? "lower_cost_alternative"
        : "avoided_purchase",
    quantity: Number(row.quantity),
    currency: "GBP",
    calculationMethod:
      row.calculation_method === "lower_cost_alternative"
        ? "lower_cost_alternative"
        : "avoided_purchase",
    provenance:
      row.provenance === "user_adjustment" ||
      row.provenance === "manual_entry" ||
      row.provenance === "estimate"
        ? row.provenance
        : "source_default",
    expectedSpendPence: row.expected_spend_pence,
    actualSpendPence: row.actual_spend_pence,
    confirmedAmountPence: row.confirmed_amount_pence,
    comparisonInputs: row.comparison_inputs ?? {},
    benefitBasis:
      row.benefit_basis === "pack_purchase" || row.benefit_basis === "unit_use"
        ? row.benefit_basis
        : "avoided",
    comparableQuantityConfirmed: row.comparable_quantity_confirmed,
    eventDate: row.event_date,
    includedInAccountTransfer: row.included_in_account_transfer,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function requireSignedIn(userId: string): AuthResult<string> {
  if (!userId.trim()) {
    return {
      ok: false,
      message: "Sign in to record an unspent amount.",
    };
  }

  return { ok: true, data: userId };
}

function validateRecordInput(input: RecordEventInput): AuthResult<number> {
  if (!input.submissionKey.trim()) {
    return {
      ok: false,
      message: "Start the recording again, then try once more.",
    };
  }

  if (!input.displayName.trim()) {
    return {
      ok: false,
      message: "Choose an item before recording an unspent amount.",
    };
  }

  if (!Number.isFinite(input.quantity) || input.quantity <= 0) {
    return {
      ok: false,
      message: "Enter a quantity greater than zero.",
    };
  }

  if (!isAllowedEventDate(input.eventDate)) {
    return {
      ok: false,
      message: "Choose today or an earlier date.",
    };
  }

  return calculateRecordedAmount({
    eventKind: input.eventKind,
    expectedSpendPence: input.expectedSpendPence,
    actualSpendPence: input.actualSpendPence,
  });
}

export function createRecordingOperations(client: SupabaseClient) {
  return {
    async listEvents(userId: string): Promise<AuthResult<RecordedEvent[]>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const result = await client
          .from("recorded_events")
          .select(RECORDED_EVENT_COLUMNS)
          .eq("user_id", signedIn.data)
          .order("event_date", { ascending: false })
          .order("created_at", { ascending: false });

        if (result.error) {
          return mapRecordingFailure(result.error, "load");
        }

        return {
          ok: true,
          data: (result.data ?? []).map((row) =>
            toRecordedEvent(row as RecordedEventRow),
          ),
        };
      } catch (error) {
        return mapRecordingFailure(error, "load");
      }
    },

    async getEvent(
      userId: string,
      eventId: string,
    ): Promise<AuthResult<RecordedEvent | null>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const result = await client
          .from("recorded_events")
          .select(RECORDED_EVENT_COLUMNS)
          .eq("user_id", signedIn.data)
          .eq("id", eventId)
          .maybeSingle();

        if (result.error) {
          return mapRecordingFailure(result.error, "load");
        }

        return {
          ok: true,
          data: result.data
            ? toRecordedEvent(result.data as RecordedEventRow)
            : null,
        };
      } catch (error) {
        return mapRecordingFailure(error, "load");
      }
    },

    async recordEvent(
      userId: string,
      input: RecordEventInput,
    ): Promise<AuthResult<RecordedEvent>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      const amount = validateRecordInput(input);
      if (!amount.ok) {
        return amount;
      }

      try {
        const existingSubmission = await client
          .from("recorded_events")
          .select(RECORDED_EVENT_COLUMNS)
          .eq("user_id", signedIn.data)
          .eq("submission_key", input.submissionKey.trim())
          .maybeSingle();

        if (existingSubmission.error) {
          return mapRecordingFailure(existingSubmission.error, "save");
        }

        if (existingSubmission.data) {
          return {
            ok: true,
            data: toRecordedEvent(existingSubmission.data as RecordedEventRow),
          };
        }

        const existingForItem = input.itemKey
          ? await client
              .from("recorded_events")
              .select("benefit_basis")
              .eq("user_id", signedIn.data)
              .eq("item_key", input.itemKey)
          : { data: [], error: null };

        if (existingForItem.error) {
          return mapRecordingFailure(existingForItem.error, "save");
        }

        const existingBases = (existingForItem.data ?? []).map((row) => {
          const basis = (row as { benefit_basis: string }).benefit_basis;
          return basis === "pack_purchase" || basis === "unit_use"
            ? basis
            : "avoided";
        }) as BenefitBasis[];

        if (existingBases.length > 0 && !input.confirmRepeat) {
          return { ok: false, message: REPEAT_CONFIRM };
        }

        const multipack = checkMultipackRecording({
          eventKind: input.eventKind,
          equivalentUnits: input.equivalentUnits,
          comparableQuantityConfirmed: input.comparableQuantityConfirmed,
          benefitBasis: input.benefitBasis,
          existingBenefitBases: existingBases,
        });
        if (!multipack.ok) {
          return multipack;
        }

        const inserted = await client
          .from("recorded_events")
          .insert({
            user_id: signedIn.data,
            submission_key: input.submissionKey.trim(),
            item_key: input.itemKey,
            item_code: input.itemCode,
            display_name: input.displayName.trim(),
            category_key: input.categoryKey,
            event_kind: input.eventKind,
            quantity: input.quantity,
            currency: "GBP",
            calculation_method: input.eventKind,
            provenance: input.provenance,
            expected_spend_pence: input.expectedSpendPence,
            actual_spend_pence: input.actualSpendPence,
            confirmed_amount_pence: amount.data,
            comparison_inputs: input.comparisonInputs,
            benefit_basis: input.benefitBasis,
            comparable_quantity_confirmed: input.comparableQuantityConfirmed,
            event_date: input.eventDate,
          })
          .select(RECORDED_EVENT_COLUMNS)
          .single();

        if (inserted.error || !inserted.data) {
          const retry = await client
            .from("recorded_events")
            .select(RECORDED_EVENT_COLUMNS)
            .eq("user_id", signedIn.data)
            .eq("submission_key", input.submissionKey.trim())
            .maybeSingle();

          if (retry.data) {
            return {
              ok: true,
              data: toRecordedEvent(retry.data as RecordedEventRow),
            };
          }

          return mapRecordingFailure(
            inserted.error ?? new Error("Unable to save the recorded amount."),
            "save",
          );
        }

        return {
          ok: true,
          data: toRecordedEvent(inserted.data as RecordedEventRow),
        };
      } catch (error) {
        return mapRecordingFailure(error, "save");
      }
    },

    async updateEvent(
      userId: string,
      eventId: string,
      input: Omit<RecordEventInput, "submissionKey" | "confirmRepeat">,
      allocationReductions: AllocationReduction[] = [],
    ): Promise<AuthResult<RecordedEvent>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      const amount = validateRecordInput({
        ...input,
        submissionKey: "update",
        confirmRepeat: true,
      });
      if (!amount.ok) {
        return amount;
      }

      try {
        const current = await client
          .from("recorded_events")
          .select(RECORDED_EVENT_COLUMNS)
          .eq("user_id", signedIn.data)
          .eq("id", eventId)
          .maybeSingle();

        if (current.error) {
          return mapRecordingFailure(current.error, "save");
        }
        if (!current.data) {
          return {
            ok: false,
            message: "That recorded amount could not be found.",
          };
        }

        const event = toRecordedEvent(current.data as RecordedEventRow);
        if (event.includedInAccountTransfer) {
          return { ok: false, message: TRANSFER_LOCKED };
        }

        const pots = createPotOperations(client);
        const existingAllocations = await pots.listEventAllocations(
          signedIn.data,
          eventId,
        );
        if (!existingAllocations.ok) {
          return existingAllocations;
        }
        if (
          existingAllocations.data.length > 1 &&
          existingAllocations.data.reduce(
            (sum, item) => sum + item.amountPence,
            0,
          ) > amount.data &&
          allocationReductions.length === 0
        ) {
          return {
            ok: false,
            message:
              "This recorded amount is now less than the allocated total. Choose which pot allocations to reduce.",
          };
        }

        const existingForItem = input.itemKey
          ? await client
              .from("recorded_events")
              .select("id, benefit_basis")
              .eq("user_id", signedIn.data)
              .eq("item_key", input.itemKey)
          : { data: [], error: null };

        if (existingForItem.error) {
          return mapRecordingFailure(existingForItem.error, "save");
        }

        const existingBases = (existingForItem.data ?? [])
          .filter((row) => (row as { id: string }).id !== eventId)
          .map((row) => {
            const basis = (row as { benefit_basis: string }).benefit_basis;
            return basis === "pack_purchase" || basis === "unit_use"
              ? basis
              : "avoided";
          }) as BenefitBasis[];

        const multipack = checkMultipackRecording({
          eventKind: input.eventKind,
          equivalentUnits: input.equivalentUnits,
          comparableQuantityConfirmed: input.comparableQuantityConfirmed,
          benefitBasis: input.benefitBasis,
          existingBenefitBases: existingBases,
        });
        if (!multipack.ok) {
          return multipack;
        }

        const updated = await client
          .from("recorded_events")
          .update({
            item_key: input.itemKey,
            item_code: input.itemCode,
            display_name: input.displayName.trim(),
            category_key: input.categoryKey,
            event_kind: input.eventKind,
            quantity: input.quantity,
            calculation_method: input.eventKind,
            provenance: input.provenance,
            expected_spend_pence: input.expectedSpendPence,
            actual_spend_pence: input.actualSpendPence,
            confirmed_amount_pence: amount.data,
            comparison_inputs: input.comparisonInputs,
            benefit_basis: input.benefitBasis,
            comparable_quantity_confirmed: input.comparableQuantityConfirmed,
            event_date: input.eventDate,
          })
          .eq("user_id", signedIn.data)
          .eq("id", eventId)
          .select(RECORDED_EVENT_COLUMNS)
          .single();

        if (updated.error || !updated.data) {
          return mapRecordingFailure(
            updated.error ?? new Error("Unable to update the recorded amount."),
            "save",
          );
        }

        const reconciled = await pots.reconcileAllocationsAfterAmountChange(
          signedIn.data,
          eventId,
          amount.data,
          allocationReductions,
        );
        if (!reconciled.ok) {
          return reconciled;
        }

        return {
          ok: true,
          data: toRecordedEvent(updated.data as RecordedEventRow),
        };
      } catch (error) {
        return mapRecordingFailure(error, "save");
      }
    },

    async deleteEvent(
      userId: string,
      eventId: string,
    ): Promise<AuthResult<true>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const current = await client
          .from("recorded_events")
          .select("id, included_in_account_transfer")
          .eq("user_id", signedIn.data)
          .eq("id", eventId)
          .maybeSingle();

        if (current.error) {
          return mapRecordingFailure(current.error, "save");
        }
        if (!current.data) {
          return {
            ok: false,
            message: "That recorded amount could not be found.",
          };
        }
        if (
          (current.data as { included_in_account_transfer: boolean })
            .included_in_account_transfer
        ) {
          return { ok: false, message: TRANSFER_LOCKED };
        }

        const deleted = await client
          .from("recorded_events")
          .delete()
          .eq("user_id", signedIn.data)
          .eq("id", eventId);

        if (deleted.error) {
          return mapRecordingFailure(deleted.error, "save");
        }

        return { ok: true, data: true };
      } catch (error) {
        return mapRecordingFailure(error, "save");
      }
    },
  };
}
