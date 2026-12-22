import type { SupabaseClient } from "@supabase/supabase-js";
import type { AuthResult } from "./auth";
import { createRecordingOperations, localToday } from "./recording";

export type RecurrenceFrequency = "daily" | "weekly" | "monthly";
export type RecurrenceStatus = "active" | "paused" | "discontinued";
export type OccurrenceResponse = "confirmed" | "declined" | "dismissed" | "missed";

export type RecurringOpportunity = {
  id: string;
  userId: string;
  itemKey: string | null;
  itemCode: string | null;
  displayName: string;
  categoryKey: string | null;
  usualAmountPence: number;
  frequency: RecurrenceFrequency;
  dueWeekday: number | null;
  dueDayOfMonth: number | null;
  dueTime: string;
  status: RecurrenceStatus;
  notificationsEnabled: boolean;
  createdAt: string;
  updatedAt: string;
};

export type RecurringOccurrence = {
  id: string;
  userId: string;
  opportunityId: string;
  occurrenceKey: string;
  response: OccurrenceResponse;
  recordedEventId: string | null;
  createdAt: string;
  updatedAt: string;
};

export type RecurrencePreferences = {
  userId: string;
  notificationsEnabled: boolean;
  reminderPreference: string | null;
};

export type CreateOpportunityInput = {
  itemKey: string | null;
  itemCode: string | null;
  displayName: string;
  categoryKey: string | null;
  usualAmountPence: number;
  frequency: RecurrenceFrequency;
  dueWeekday: number | null;
  dueDayOfMonth: number | null;
  dueTime: string;
  notificationsEnabled: boolean;
};

export type DuePrompt = {
  opportunity: RecurringOpportunity;
  occurrenceKey: string;
};

const OPPORTUNITY_COLUMNS =
  "id, user_id, item_key, item_code, display_name, category_key, usual_amount_pence, frequency, due_weekday, due_day_of_month, due_time, status, notifications_enabled, created_at, updated_at";
const OCCURRENCE_COLUMNS =
  "id, user_id, opportunity_id, occurrence_key, response, recorded_event_id, created_at, updated_at";

type OpportunityRow = {
  id: string;
  user_id: string;
  item_key: string | null;
  item_code: string | null;
  display_name: string;
  category_key: string | null;
  usual_amount_pence: number;
  frequency: string;
  due_weekday: number | null;
  due_day_of_month: number | null;
  due_time: string;
  status: string;
  notifications_enabled: boolean;
  created_at: string;
  updated_at: string;
};

type OccurrenceRow = {
  id: string;
  user_id: string;
  opportunity_id: string;
  occurrence_key: string;
  response: string;
  recorded_event_id: string | null;
  created_at: string;
  updated_at: string;
};

export function localWeekdayMondayFirst(now = new Date()): number {
  const weekday = now.getDay();
  return weekday === 0 ? 7 : weekday;
}

export function localTimeHm(now = new Date()): string {
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

export function occurrenceKeyFor(
  opportunity: Pick<
    RecurringOpportunity,
    "frequency" | "dueWeekday" | "dueDayOfMonth"
  >,
  now = new Date(),
): string | null {
  const today = localToday(now);
  if (opportunity.frequency === "daily") {
    return today;
  }
  if (opportunity.frequency === "weekly") {
    return opportunity.dueWeekday === localWeekdayMondayFirst(now) ? today : null;
  }
  if (opportunity.dueDayOfMonth === now.getDate()) {
    return today.slice(0, 7);
  }
  return null;
}

export function isOccurrenceDue(
  opportunity: RecurringOpportunity,
  now = new Date(),
): boolean {
  if (opportunity.status !== "active") {
    return false;
  }
  if (!occurrenceKeyFor(opportunity, now)) {
    return false;
  }
  return localTimeHm(now) >= opportunity.dueTime;
}

export function recurrenceSubmissionKey(
  opportunityId: string,
  occurrenceKey: string,
): string {
  return `recurrence:${opportunityId}:${occurrenceKey}`;
}

function requireSignedIn(userId: string): AuthResult<string> {
  if (!userId.trim()) {
    return { ok: false, message: "Sign in to use recurring opportunities." };
  }
  return { ok: true, data: userId };
}

function mapRecurrenceFailure(
  error: unknown,
  kind: "load" | "save",
): AuthResult<never> {
  const fallback =
    kind === "save"
      ? "Your recurring opportunity could not be saved. Check your connection and try again."
      : "Your recurring opportunities could not be loaded. Check your connection and try again.";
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

function toOpportunity(row: OpportunityRow): RecurringOpportunity {
  return {
    id: row.id,
    userId: row.user_id,
    itemKey: row.item_key,
    itemCode: row.item_code,
    displayName: row.display_name,
    categoryKey: row.category_key,
    usualAmountPence: row.usual_amount_pence,
    frequency:
      row.frequency === "weekly" || row.frequency === "monthly"
        ? row.frequency
        : "daily",
    dueWeekday: row.due_weekday,
    dueDayOfMonth: row.due_day_of_month,
    dueTime: row.due_time,
    status:
      row.status === "paused" || row.status === "discontinued"
        ? row.status
        : "active",
    notificationsEnabled: row.notifications_enabled,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toOccurrence(row: OccurrenceRow): RecurringOccurrence {
  return {
    id: row.id,
    userId: row.user_id,
    opportunityId: row.opportunity_id,
    occurrenceKey: row.occurrence_key,
    response:
      row.response === "declined" ||
      row.response === "dismissed" ||
      row.response === "missed"
        ? row.response
        : "confirmed",
    recordedEventId: row.recorded_event_id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function validateOpportunityInput(
  input: CreateOpportunityInput,
): AuthResult<CreateOpportunityInput> {
  const displayName = input.displayName.trim();
  if (!displayName) {
    return { ok: false, message: "Enter a name for this recurring opportunity." };
  }
  if (!Number.isInteger(input.usualAmountPence) || input.usualAmountPence <= 0) {
    return {
      ok: false,
      message: "Enter a usual amount in whole pence greater than zero.",
    };
  }
  if (!["daily", "weekly", "monthly"].includes(input.frequency)) {
    return { ok: false, message: "Choose daily, weekly or monthly." };
  }
  if (!/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(input.dueTime)) {
    return { ok: false, message: "Enter a due time as HH:MM." };
  }
  if (
    input.frequency === "weekly" &&
    (input.dueWeekday === null || input.dueWeekday < 1 || input.dueWeekday > 7)
  ) {
    return { ok: false, message: "Choose the due day for this weekly opportunity." };
  }
  if (
    input.frequency === "monthly" &&
    (input.dueDayOfMonth === null ||
      input.dueDayOfMonth < 1 ||
      input.dueDayOfMonth > 31)
  ) {
    return {
      ok: false,
      message: "Choose the due day of the month for this opportunity.",
    };
  }

  return {
    ok: true,
    data: {
      ...input,
      displayName,
      dueWeekday: input.frequency === "weekly" ? input.dueWeekday : null,
      dueDayOfMonth: input.frequency === "monthly" ? input.dueDayOfMonth : null,
    },
  };
}

export function createRecurrenceOperations(client: SupabaseClient) {
  async function loadOpportunity(userId: string, opportunityId: string) {
    return client
      .from("recurring_opportunities")
      .select(OPPORTUNITY_COLUMNS)
      .eq("user_id", userId)
      .eq("id", opportunityId)
      .maybeSingle();
  }

  async function loadOccurrence(
    userId: string,
    opportunityId: string,
    occurrenceKey: string,
  ) {
    return client
      .from("recurring_occurrences")
      .select(OCCURRENCE_COLUMNS)
      .eq("user_id", userId)
      .eq("opportunity_id", opportunityId)
      .eq("occurrence_key", occurrenceKey)
      .maybeSingle();
  }

  async function saveOccurrence(
    userId: string,
    opportunityId: string,
    occurrenceKey: string,
    response: OccurrenceResponse,
    recordedEventId: string | null,
  ): Promise<AuthResult<RecurringOccurrence>> {
    const existing = await loadOccurrence(userId, opportunityId, occurrenceKey);
    if (existing.error) {
      return mapRecurrenceFailure(existing.error, "save");
    }
    if (existing.data) {
      return { ok: true, data: toOccurrence(existing.data as OccurrenceRow) };
    }

    const inserted = await client
      .from("recurring_occurrences")
      .insert({
        user_id: userId,
        opportunity_id: opportunityId,
        occurrence_key: occurrenceKey,
        response,
        recorded_event_id: recordedEventId,
      })
      .select(OCCURRENCE_COLUMNS)
      .single();

    if (inserted.error || !inserted.data) {
      const raced = await loadOccurrence(userId, opportunityId, occurrenceKey);
      if (raced.data) {
        return { ok: true, data: toOccurrence(raced.data as OccurrenceRow) };
      }
      return mapRecurrenceFailure(
        inserted.error ?? new Error("Unable to save this occurrence."),
        "save",
      );
    }

    return { ok: true, data: toOccurrence(inserted.data as OccurrenceRow) };
  }

  return {
    async listOpportunities(
      userId: string,
    ): Promise<AuthResult<RecurringOpportunity[]>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const result = await client
          .from("recurring_opportunities")
          .select(OPPORTUNITY_COLUMNS)
          .eq("user_id", signedIn.data)
          .order("created_at", { ascending: false });
        if (result.error) {
          return mapRecurrenceFailure(result.error, "load");
        }
        return {
          ok: true,
          data: (result.data ?? []).map((row) =>
            toOpportunity(row as OpportunityRow),
          ),
        };
      } catch (error) {
        return mapRecurrenceFailure(error, "load");
      }
    },

    async createOpportunity(
      userId: string,
      input: CreateOpportunityInput,
    ): Promise<AuthResult<RecurringOpportunity>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }
      const validated = validateOpportunityInput(input);
      if (!validated.ok) {
        return validated;
      }

      try {
        const result = await client
          .from("recurring_opportunities")
          .insert({
            user_id: signedIn.data,
            item_key: validated.data.itemKey,
            item_code: validated.data.itemCode,
            display_name: validated.data.displayName,
            category_key: validated.data.categoryKey,
            usual_amount_pence: validated.data.usualAmountPence,
            frequency: validated.data.frequency,
            due_weekday: validated.data.dueWeekday,
            due_day_of_month: validated.data.dueDayOfMonth,
            due_time: validated.data.dueTime,
            status: "active",
            notifications_enabled: validated.data.notificationsEnabled,
          })
          .select(OPPORTUNITY_COLUMNS)
          .single();
        if (result.error || !result.data) {
          return mapRecurrenceFailure(
            result.error ?? new Error("Unable to create this opportunity."),
            "save",
          );
        }
        return { ok: true, data: toOpportunity(result.data as OpportunityRow) };
      } catch (error) {
        return mapRecurrenceFailure(error, "save");
      }
    },

    async updateOpportunity(
      userId: string,
      opportunityId: string,
      input: CreateOpportunityInput,
    ): Promise<AuthResult<RecurringOpportunity>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }
      const validated = validateOpportunityInput(input);
      if (!validated.ok) {
        return validated;
      }

      try {
        const result = await client
          .from("recurring_opportunities")
          .update({
            item_key: validated.data.itemKey,
            item_code: validated.data.itemCode,
            display_name: validated.data.displayName,
            category_key: validated.data.categoryKey,
            usual_amount_pence: validated.data.usualAmountPence,
            frequency: validated.data.frequency,
            due_weekday: validated.data.dueWeekday,
            due_day_of_month: validated.data.dueDayOfMonth,
            due_time: validated.data.dueTime,
            notifications_enabled: validated.data.notificationsEnabled,
          })
          .eq("user_id", signedIn.data)
          .eq("id", opportunityId)
          .select(OPPORTUNITY_COLUMNS)
          .single();
        if (result.error || !result.data) {
          return mapRecurrenceFailure(
            result.error ?? new Error("Unable to update this opportunity."),
            "save",
          );
        }
        return { ok: true, data: toOpportunity(result.data as OpportunityRow) };
      } catch (error) {
        return mapRecurrenceFailure(error, "save");
      }
    },

    async setOpportunityStatus(
      userId: string,
      opportunityId: string,
      status: RecurrenceStatus,
    ): Promise<AuthResult<RecurringOpportunity>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const result = await client
          .from("recurring_opportunities")
          .update({ status })
          .eq("user_id", signedIn.data)
          .eq("id", opportunityId)
          .select(OPPORTUNITY_COLUMNS)
          .single();
        if (result.error || !result.data) {
          return mapRecurrenceFailure(
            result.error ?? new Error("Unable to update this opportunity."),
            "save",
          );
        }
        return { ok: true, data: toOpportunity(result.data as OpportunityRow) };
      } catch (error) {
        return mapRecurrenceFailure(error, "save");
      }
    },

    async listDuePrompts(
      userId: string,
      now = new Date(),
    ): Promise<AuthResult<DuePrompt[]>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      const listed = await this.listOpportunities(signedIn.data);
      if (!listed.ok) {
        return listed;
      }

      try {
        const due: DuePrompt[] = [];
        for (const opportunity of listed.data) {
          if (!isOccurrenceDue(opportunity, now)) {
            continue;
          }
          const occurrenceKey = occurrenceKeyFor(opportunity, now);
          if (!occurrenceKey) {
            continue;
          }
          const existing = await loadOccurrence(
            signedIn.data,
            opportunity.id,
            occurrenceKey,
          );
          if (existing.error) {
            return mapRecurrenceFailure(existing.error, "load");
          }
          if (!existing.data) {
            due.push({ opportunity, occurrenceKey });
          }
        }
        return { ok: true, data: due };
      } catch (error) {
        return mapRecurrenceFailure(error, "load");
      }
    },

    async confirmOccurrence(
      userId: string,
      opportunityId: string,
      occurrenceKey: string,
      amountPence: number,
      confirmRepeat = false,
    ): Promise<AuthResult<RecurringOccurrence>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }
      if (!Number.isInteger(amountPence) || amountPence <= 0) {
        return {
          ok: false,
          message: "Enter a confirmed amount in whole pence greater than zero.",
        };
      }

      try {
        const existing = await loadOccurrence(
          signedIn.data,
          opportunityId,
          occurrenceKey,
        );
        if (existing.error) {
          return mapRecurrenceFailure(existing.error, "save");
        }
        if (existing.data) {
          return { ok: true, data: toOccurrence(existing.data as OccurrenceRow) };
        }

        const loaded = await loadOpportunity(signedIn.data, opportunityId);
        if (loaded.error) {
          return mapRecurrenceFailure(loaded.error, "save");
        }
        if (!loaded.data) {
          return {
            ok: false,
            message: "That recurring opportunity could not be found.",
          };
        }
        const opportunity = toOpportunity(loaded.data as OpportunityRow);

        const recording = createRecordingOperations(client);
        const recorded = await recording.recordEvent(signedIn.data, {
          submissionKey: recurrenceSubmissionKey(opportunityId, occurrenceKey),
          itemKey: opportunity.itemKey,
          itemCode: opportunity.itemCode,
          displayName: opportunity.displayName,
          categoryKey: opportunity.categoryKey,
          eventKind: "avoided_purchase",
          quantity: 1,
          provenance: "manual_entry",
          expectedSpendPence: amountPence,
          actualSpendPence: 0,
          comparisonInputs: { usualAmountPence: opportunity.usualAmountPence },
          benefitBasis: "avoided",
          comparableQuantityConfirmed: false,
          equivalentUnits: null,
          eventDate: localToday(),
          confirmRepeat,
        });
        if (!recorded.ok) {
          return recorded;
        }

        return saveOccurrence(
          signedIn.data,
          opportunityId,
          occurrenceKey,
          "confirmed",
          recorded.data.id,
        );
      } catch (error) {
        return mapRecurrenceFailure(error, "save");
      }
    },

    async respondWithoutRecording(
      userId: string,
      opportunityId: string,
      occurrenceKey: string,
      response: Exclude<OccurrenceResponse, "confirmed">,
    ): Promise<AuthResult<RecurringOccurrence>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        return saveOccurrence(
          signedIn.data,
          opportunityId,
          occurrenceKey,
          response,
          null,
        );
      } catch (error) {
        return mapRecurrenceFailure(error, "save");
      }
    },

    async loadPreferences(
      userId: string,
    ): Promise<AuthResult<RecurrencePreferences>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const result = await client
          .from("recurrence_preferences")
          .select("user_id, notifications_enabled, reminder_preference")
          .eq("user_id", signedIn.data)
          .maybeSingle();
        if (result.error) {
          return mapRecurrenceFailure(result.error, "load");
        }
        if (!result.data) {
          return {
            ok: true,
            data: {
              userId: signedIn.data,
              notificationsEnabled: false,
              reminderPreference: null,
            },
          };
        }
        const row = result.data as {
          user_id: string;
          notifications_enabled: boolean;
          reminder_preference: string | null;
        };
        return {
          ok: true,
          data: {
            userId: row.user_id,
            notificationsEnabled: row.notifications_enabled,
            reminderPreference: row.reminder_preference,
          },
        };
      } catch (error) {
        return mapRecurrenceFailure(error, "load");
      }
    },

    async savePreferences(
      userId: string,
      notificationsEnabled: boolean,
      reminderPreference: string | null,
    ): Promise<AuthResult<RecurrencePreferences>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const result = await client.from("recurrence_preferences").upsert(
          {
            user_id: signedIn.data,
            notifications_enabled: notificationsEnabled,
            reminder_preference: reminderPreference,
          },
          { onConflict: "user_id" },
        );
        if (result.error) {
          return mapRecurrenceFailure(result.error, "save");
        }
        return this.loadPreferences(signedIn.data);
      } catch (error) {
        return mapRecurrenceFailure(error, "save");
      }
    },
  };
}
