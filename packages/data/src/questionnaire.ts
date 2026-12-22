import type { SupabaseClient } from "@supabase/supabase-js";
import type { AuthResult } from "./auth";
import { CATALOGUE_CATEGORIES } from "./cataloguePricing";
import { createPotOperations, type CreatePotInput } from "./pots";
import { catalogueItemKey } from "./publishedCatalogue";

export type QuestionnaireStatus = "in_progress" | "completed" | "dismissed";
export type WeeklyAimState = "unanswered" | "declined" | "set";
export type HabitFrequency =
  | "most_days"
  | "few_times_a_week"
  | "once_a_week"
  | "few_times_a_month"
  | "occasionally"
  | "it_varies";
export type HabitChangePreference =
  | "skip_sometimes"
  | "lower_cost_alternative"
  | "buy_less_often"
  | "just_keep_track"
  | "reduce_overall_spend";
export type ReminderPreference =
  | "daily_nudge"
  | "chosen_routines"
  | "weekly_check_in"
  | "show_progress"
  | "no_reminders";

export type QuestionnaireGoal = {
  key: string;
  customLabel: string | null;
  targetAmountPence: number | null;
  targetDate: string | null;
};

export type QuestionnaireListedItem = {
  key: string;
  label: string;
  source: "catalogue" | "custom";
};

export type QuestionnaireHabit = {
  key: string;
  customLabel: string | null;
  frequency: HabitFrequency | null;
  typicalPricePence: number | null;
  priceUnknown: boolean;
  changePreference: HabitChangePreference | null;
  listedItems: QuestionnaireListedItem[];
};

export type QuestionnaireAnswers = {
  goals: QuestionnaireGoal[];
  habits: QuestionnaireHabit[];
  notSureYet: boolean;
  contexts: string[];
  weeklyAim: {
    state: WeeklyAimState;
    amountPence: number | null;
  };
  reminderPreference: ReminderPreference | null;
};

export type QuestionnaireRecord = {
  id: string;
  userId: string;
  status: QuestionnaireStatus;
  currentStep: number;
  answers: QuestionnaireAnswers;
  seedConfirmed: boolean;
  createdAt: string;
  updatedAt: string;
};

export const QUESTIONNAIRE_GOALS = [
  { key: "holiday", label: "A holiday" },
  { key: "little-treat", label: "A little treat" },
  { key: "big-purchase", label: "A big purchase" },
  { key: "time-with-family-or-friends", label: "Time with family or friends" },
  { key: "emergency-cushion", label: "An emergency cushion" },
  { key: "something-for-my-home", label: "Something for my home" },
  { key: "personal-goal", label: "A personal goal" },
  { key: "just-see-what-adds-up", label: "Just see what adds up" },
] as const;

export const QUESTIONNAIRE_HABITS = [
  ...CATALOGUE_CATEGORIES.map((category) => ({
    key: category.key,
    label: category.label,
  })),
  { key: "something-else", label: "Something else" },
  { key: "not-sure-yet", label: "Not sure yet" },
];

export const HABIT_FREQUENCIES: { key: HabitFrequency; label: string }[] = [
  { key: "most_days", label: "Most days" },
  { key: "few_times_a_week", label: "A few times a week" },
  { key: "once_a_week", label: "Once a week" },
  { key: "few_times_a_month", label: "A few times a month" },
  { key: "occasionally", label: "Occasionally" },
  { key: "it_varies", label: "It varies" },
];

export const HABIT_CHANGE_PREFERENCES: {
  key: HabitChangePreference;
  label: string;
}[] = [
  { key: "skip_sometimes", label: "Skip it sometimes" },
  { key: "lower_cost_alternative", label: "Choose a lower-cost alternative" },
  { key: "buy_less_often", label: "Buy it less often" },
  { key: "just_keep_track", label: "Just keep track for now" },
];

export const SUBSCRIPTION_CHANGE_PREFERENCES: {
  key: HabitChangePreference;
  label: string;
}[] = [
  { key: "reduce_overall_spend", label: "Reduce overall subscription spend" },
  { key: "just_keep_track", label: "Just keep track for now" },
];

export const SUBSCRIPTIONS_HABIT_KEY = "subscriptions";

export const SPENDING_CONTEXTS = [
  { key: "way-to-work-or-study", label: "On my way to work or study" },
  { key: "during-a-break", label: "During a break" },
  { key: "out-and-about", label: "When I'm out and about" },
  { key: "while-socialising", label: "While socialising" },
  { key: "in-the-evenings", label: "In the evenings" },
  { key: "at-weekends", label: "At weekends" },
  { key: "while-browsing-online", label: "While browsing online" },
  { key: "no-particular-pattern", label: "No particular pattern" },
] as const;

export const WEEKLY_AIM_OPTIONS = [
  { key: "500", label: "£5", amountPence: 500 },
  { key: "1000", label: "£10", amountPence: 1000 },
  { key: "2000", label: "£20", amountPence: 2000 },
  { key: "5000", label: "£50", amountPence: 5000 },
  { key: "custom", label: "My own amount", amountPence: null },
  { key: "none", label: "No target yet", amountPence: null },
] as const;

export const REMINDER_PREFERENCES: {
  key: ReminderPreference;
  label: string;
}[] = [
  { key: "daily_nudge", label: "A little daily nudge" },
  { key: "chosen_routines", label: "Remind me about my chosen routines" },
  { key: "weekly_check_in", label: "A weekly check-in" },
  { key: "show_progress", label: "Just show me my progress" },
  { key: "no_reminders", label: "No reminders, thanks" },
];

const QUESTIONNAIRE_COLUMNS =
  "id, user_id, status, current_step, answers, seed_confirmed, created_at, updated_at";

type QuestionnaireRow = {
  id: string;
  user_id: string;
  status: string;
  current_step: number;
  answers: unknown;
  seed_confirmed: boolean;
  created_at: string;
  updated_at: string;
};

export function emptyQuestionnaireAnswers(): QuestionnaireAnswers {
  return {
    goals: [],
    habits: [],
    notSureYet: false,
    contexts: [],
    weeklyAim: { state: "unanswered", amountPence: null },
    reminderPreference: null,
  };
}

export function shouldShowQuestionnaire(
  record: QuestionnaireRecord | null,
): boolean {
  return !record || record.status === "in_progress";
}

export function shouldSkipRoutineStep(answers: QuestionnaireAnswers): boolean {
  return answers.notSureYet || answers.habits.length === 0;
}

function asString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function asPence(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) && value > 0
    ? value
    : null;
}

function listedItemKey(label: string, source: "catalogue" | "custom"): string {
  return `${source}:${label.trim().toLowerCase().replace(/\s+/g, "-")}`;
}

function normaliseListedItems(value: unknown): QuestionnaireListedItem[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const items: QuestionnaireListedItem[] = [];
  for (const entry of value) {
    if (!entry || typeof entry !== "object") {
      continue;
    }
    const item = entry as Record<string, unknown>;
    const label = asString(item.label);
    const source = item.source === "custom" ? "custom" : "catalogue";
    const key = asString(item.key) ?? (label ? listedItemKey(label, source) : null);
    if (!label || !key) {
      continue;
    }
    if (
      items.some(
        (existing) =>
          existing.key === key ||
          existing.label.toLowerCase() === label.toLowerCase(),
      )
    ) {
      continue;
    }
    items.push({ key, label, source });
  }
  return items;
}

function allowedChangePreferences(habitKey: string) {
  return habitKey === SUBSCRIPTIONS_HABIT_KEY
    ? SUBSCRIPTION_CHANGE_PREFERENCES
    : HABIT_CHANGE_PREFERENCES;
}

function asBoolean(value: unknown): boolean {
  return value === true;
}

export function normaliseQuestionnaireAnswers(
  raw: unknown,
): QuestionnaireAnswers {
  const source =
    raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const goals = Array.isArray(source.goals)
    ? source.goals
        .map((item) => {
          if (!item || typeof item !== "object") {
            return null;
          }
          const goal = item as Record<string, unknown>;
          const key = asString(goal.key);
          if (!key) {
            return null;
          }
          return {
            key,
            customLabel: asString(goal.customLabel),
            targetAmountPence: asPence(goal.targetAmountPence),
            targetDate: asString(goal.targetDate),
          } satisfies QuestionnaireGoal;
        })
        .filter((item): item is QuestionnaireGoal => item !== null)
        .slice(0, 3)
    : [];

  const notSureYet = asBoolean(source.notSureYet);
  const habits = notSureYet
    ? []
    : Array.isArray(source.habits)
      ? source.habits
          .map((item) => {
            if (!item || typeof item !== "object") {
              return null;
            }
            const habit = item as Record<string, unknown>;
            const key = asString(habit.key);
            if (!key || key === "not-sure-yet") {
              return null;
            }
            const frequency = asString(habit.frequency);
            const changePreference = asString(habit.changePreference);
            const priceUnknown = asBoolean(habit.priceUnknown);
            const isSubscriptions = key === SUBSCRIPTIONS_HABIT_KEY;
            return {
              key,
              customLabel: asString(habit.customLabel),
              frequency:
                !isSubscriptions &&
                HABIT_FREQUENCIES.some((item) => item.key === frequency)
                  ? (frequency as HabitFrequency)
                  : null,
              typicalPricePence:
                isSubscriptions || priceUnknown
                  ? null
                  : asPence(habit.typicalPricePence),
              priceUnknown: isSubscriptions ? false : priceUnknown,
              changePreference: allowedChangePreferences(key).some(
                (item) => item.key === changePreference,
              )
                ? (changePreference as HabitChangePreference)
                : null,
              listedItems: isSubscriptions
                ? normaliseListedItems(habit.listedItems)
                : [],
            } satisfies QuestionnaireHabit;
          })
          .filter((item): item is QuestionnaireHabit => item !== null)
      : [];

  const contexts = Array.isArray(source.contexts)
    ? source.contexts
        .map((item) => asString(item))
        .filter((item): item is string => Boolean(item))
    : [];

  const weekly =
    source.weeklyAim && typeof source.weeklyAim === "object"
      ? (source.weeklyAim as Record<string, unknown>)
      : {};
  const weeklyState = asString(weekly.state);
  const weeklyAmount = asPence(weekly.amountPence);
  const weeklyAim =
    weeklyState === "declined"
      ? { state: "declined" as const, amountPence: null }
      : weeklyState === "set" && weeklyAmount !== null
        ? {
            state: "set" as const,
            amountPence: weeklyAmount,
          }
        : { state: "unanswered" as const, amountPence: null };

  const reminder = asString(source.reminderPreference);

  return {
    goals,
    habits,
    notSureYet,
    contexts,
    weeklyAim,
    reminderPreference: REMINDER_PREFERENCES.some((item) => item.key === reminder)
      ? (reminder as ReminderPreference)
      : null,
  };
}

export function validateQuestionnaireAnswers(
  answers: QuestionnaireAnswers,
): AuthResult<QuestionnaireAnswers> {
  const normalised = normaliseQuestionnaireAnswers(answers);

  if (normalised.goals.length > 3) {
    return { ok: false, message: "Choose up to three goals." };
  }
  if (
    normalised.weeklyAim.state === "set" &&
    (normalised.weeklyAim.amountPence === null ||
      normalised.weeklyAim.amountPence <= 0)
  ) {
    return {
      ok: false,
      message: "Enter a weekly aim in pounds and pence, or choose no target yet.",
    };
  }

  return { ok: true, data: normalised };
}

export function startingFavouriteCategoryKeys(
  answers: QuestionnaireAnswers,
): string[] {
  return answers.habits
    .map((habit) => habit.key)
    .filter((key) => CATALOGUE_CATEGORIES.some((category) => category.key === key));
}

export function startingPotInputs(
  answers: QuestionnaireAnswers,
): CreatePotInput[] {
  return answers.goals
    .filter((goal) => goal.key !== "just-see-what-adds-up")
    .map((goal) => {
      const catalogueGoal = QUESTIONNAIRE_GOALS.find(
        (item) => item.key === goal.key,
      );
      return {
        name: goal.customLabel?.trim() || catalogueGoal?.label || goal.key,
        targetAmountPence: goal.targetAmountPence,
        targetDate: goal.targetDate,
      };
    })
    .filter((pot) => pot.name.trim().length > 0);
}

function requireSignedIn(userId: string): AuthResult<string> {
  if (!userId.trim()) {
    return {
      ok: false,
      message: "Sign in to use your questionnaire.",
    };
  }

  return { ok: true, data: userId };
}

function mapQuestionnaireFailure(
  error: unknown,
  kind: "load" | "save",
): AuthResult<never> {
  const fallback =
    kind === "save"
      ? "Your questionnaire answers could not be saved. Check your connection and try again."
      : "Your questionnaire answers could not be loaded. Check your connection and try again.";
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

function toQuestionnaireRecord(row: QuestionnaireRow): QuestionnaireRecord {
  const status: QuestionnaireStatus =
    row.status === "completed" || row.status === "dismissed"
      ? row.status
      : "in_progress";

  return {
    id: row.id,
    userId: row.user_id,
    status,
    currentStep: row.current_step,
    answers: normaliseQuestionnaireAnswers(row.answers),
    seedConfirmed: row.seed_confirmed,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function createQuestionnaireOperations(client: SupabaseClient) {
  return {
    async loadQuestionnaire(
      userId: string,
    ): Promise<AuthResult<QuestionnaireRecord | null>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const result = await client
          .from("questionnaire_responses")
          .select(QUESTIONNAIRE_COLUMNS)
          .eq("user_id", signedIn.data)
          .maybeSingle();

        if (result.error) {
          return mapQuestionnaireFailure(result.error, "load");
        }

        return {
          ok: true,
          data: result.data
            ? toQuestionnaireRecord(result.data as QuestionnaireRow)
            : null,
        };
      } catch (error) {
        return mapQuestionnaireFailure(error, "load");
      }
    },

    async saveProgress(
      userId: string,
      currentStep: number,
      answers: QuestionnaireAnswers,
    ): Promise<AuthResult<QuestionnaireRecord>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      const validated = validateQuestionnaireAnswers(answers);
      if (!validated.ok) {
        return validated;
      }

      try {
        const result = await client
          .from("questionnaire_responses")
          .upsert(
            {
              user_id: signedIn.data,
              status: "in_progress",
              current_step: currentStep,
              answers: validated.data,
              seed_confirmed: false,
            },
            { onConflict: "user_id" },
          )
          .select(QUESTIONNAIRE_COLUMNS)
          .single();

        if (result.error || !result.data) {
          return mapQuestionnaireFailure(
            result.error ?? new Error("Unable to save questionnaire progress."),
            "save",
          );
        }

        return {
          ok: true,
          data: toQuestionnaireRecord(result.data as QuestionnaireRow),
        };
      } catch (error) {
        return mapQuestionnaireFailure(error, "save");
      }
    },

    async dismissQuestionnaire(
      userId: string,
    ): Promise<AuthResult<QuestionnaireRecord>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const result = await client
          .from("questionnaire_responses")
          .upsert(
            {
              user_id: signedIn.data,
              status: "dismissed",
              current_step: 0,
              answers: emptyQuestionnaireAnswers(),
              seed_confirmed: false,
            },
            { onConflict: "user_id" },
          )
          .select(QUESTIONNAIRE_COLUMNS)
          .single();

        if (result.error || !result.data) {
          return mapQuestionnaireFailure(
            result.error ?? new Error("Unable to skip the questionnaire."),
            "save",
          );
        }

        return {
          ok: true,
          data: toQuestionnaireRecord(result.data as QuestionnaireRow),
        };
      } catch (error) {
        return mapQuestionnaireFailure(error, "save");
      }
    },

    async completeQuestionnaire(
      userId: string,
      answers: QuestionnaireAnswers,
      confirmSeed: boolean,
    ): Promise<AuthResult<QuestionnaireRecord>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      const validated = validateQuestionnaireAnswers(answers);
      if (!validated.ok) {
        return validated;
      }

      try {
        const result = await client
          .from("questionnaire_responses")
          .upsert(
            {
              user_id: signedIn.data,
              status: "completed",
              current_step: 8,
              answers: validated.data,
              seed_confirmed: confirmSeed,
            },
            { onConflict: "user_id" },
          )
          .select(QUESTIONNAIRE_COLUMNS)
          .single();

        if (result.error || !result.data) {
          return mapQuestionnaireFailure(
            result.error ?? new Error("Unable to save the questionnaire."),
            "save",
          );
        }

        return {
          ok: true,
          data: toQuestionnaireRecord(result.data as QuestionnaireRow),
        };
      } catch (error) {
        return mapQuestionnaireFailure(error, "save");
      }
    },

    async seedStartingFavourites(
      userId: string,
      confirmSeed: boolean,
    ): Promise<AuthResult<string[]>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      if (!confirmSeed) {
        return {
          ok: false,
          message:
            "Confirm before Unspent creates starting favourites from your answers.",
        };
      }

      try {
        const loaded = await this.loadQuestionnaire(signedIn.data);
        if (!loaded.ok) {
          return loaded;
        }
        if (!loaded.data || loaded.data.status !== "completed") {
          return {
            ok: false,
            message:
              "Confirm your questionnaire answers before creating starting favourites.",
          };
        }
        if (!loaded.data.seedConfirmed) {
          return {
            ok: false,
            message:
              "Confirm before Unspent creates starting favourites from your answers.",
          };
        }

        const categoryKeys = startingFavouriteCategoryKeys(loaded.data.answers);
        const created: string[] = [];

        for (const categoryKey of categoryKeys) {
          const items = await client
            .from("catalogue_items")
            .select("item_code")
            .eq("category_key", categoryKey)
            .eq("status", "published")
            .order("display_order", { ascending: true })
            .limit(1);

          if (items.error) {
            return mapQuestionnaireFailure(items.error, "save");
          }

          const itemCode = (items.data?.[0] as { item_code?: string } | undefined)
            ?.item_code;
          if (!itemCode) {
            continue;
          }

          const itemKey = catalogueItemKey(itemCode);
          const saved = await client.from("favourites").upsert(
            {
              user_id: signedIn.data,
              item_key: itemKey,
            },
            { onConflict: "user_id,item_key" },
          );

          if (saved.error) {
            return mapQuestionnaireFailure(saved.error, "save");
          }

          created.push(itemKey);
        }

        return { ok: true, data: created };
      } catch (error) {
        return mapQuestionnaireFailure(error, "save");
      }
    },

    async seedStartingPots(
      userId: string,
      confirmSeed: boolean,
    ): Promise<AuthResult<string[]>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      if (!confirmSeed) {
        return {
          ok: false,
          message:
            "Confirm before Unspent creates starting pots from your answers.",
        };
      }

      try {
        const loaded = await this.loadQuestionnaire(signedIn.data);
        if (!loaded.ok) {
          return loaded;
        }
        if (!loaded.data || loaded.data.status !== "completed") {
          return {
            ok: false,
            message:
              "Confirm your questionnaire answers before creating starting pots.",
          };
        }
        if (!loaded.data.seedConfirmed) {
          return {
            ok: false,
            message:
              "Confirm before Unspent creates starting pots from your answers.",
          };
        }

        const pots = createPotOperations(client);
        const existing = await pots.listPots(signedIn.data);
        if (!existing.ok) {
          return existing;
        }

        const created: string[] = [];
        for (const input of startingPotInputs(loaded.data.answers)) {
          if (
            existing.data.some(
              (pot) => pot.name.toLowerCase() === input.name.toLowerCase(),
            )
          ) {
            continue;
          }

          const saved = await pots.createPot(signedIn.data, input);
          if (!saved.ok) {
            return saved;
          }
          created.push(saved.data.id);
        }

        return { ok: true, data: created };
      } catch (error) {
        return mapQuestionnaireFailure(error, "save");
      }
    },
  };
}
