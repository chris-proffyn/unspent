import {
  HABIT_CHANGE_PREFERENCES,
  HABIT_FREQUENCIES,
  QUESTIONNAIRE_GOALS,
  QUESTIONNAIRE_HABITS,
  REMINDER_PREFERENCES,
  SPENDING_CONTEXTS,
  SUBSCRIPTION_CHANGE_PREFERENCES,
  WEEKLY_AIM_OPTIONS,
} from "./questionnaire";

export type QuestionnaireOption = {
  key: string;
  label: string;
};

export type QuestionnaireWeeklyAimOption = QuestionnaireOption & {
  amountPence: number | null;
};

export type QuestionnaireDefinition = {
  welcomeTitle: string;
  welcomeBody: string;
  goalsHelper: string;
  habitsHelper: string;
  routineHelper: string;
  subscriptionsPrompt: string;
  contextsHelper: string;
  weeklyAimHelper: string;
  goals: QuestionnaireOption[];
  habits: QuestionnaireOption[];
  frequencies: QuestionnaireOption[];
  changePreferences: QuestionnaireOption[];
  subscriptionChangePreferences: QuestionnaireOption[];
  contexts: QuestionnaireOption[];
  weeklyAimOptions: QuestionnaireWeeklyAimOption[];
  reminderPreferences: QuestionnaireOption[];
};

export const DEFAULT_QUESTIONNAIRE_DEFINITION: QuestionnaireDefinition = {
  welcomeTitle: "Let's make the little things add up.",
  welcomeBody:
    "Tell us a little about you and we'll make Unspent more personal. You can skip anything and change your answers later.",
  goalsHelper: "Pick the things that matter to you.",
  habitsHelper: "Choose the ones you make regularly and might like to track.",
  routineHelper: "A rough idea is fine.",
  subscriptionsPrompt:
    "Which subscriptions do you have? List the ones you pay for. You can add your own.",
  contextsHelper: "Help us understand your everyday routine.",
  weeklyAimHelper: "Set a savings aim if you like. Every little bit counts.",
  goals: QUESTIONNAIRE_GOALS.map((item) => ({ key: item.key, label: item.label })),
  habits: QUESTIONNAIRE_HABITS.map((item) => ({
    key: item.key,
    label: item.label,
  })),
  frequencies: HABIT_FREQUENCIES.map((item) => ({
    key: item.key,
    label: item.label,
  })),
  changePreferences: HABIT_CHANGE_PREFERENCES.map((item) => ({
    key: item.key,
    label: item.label,
  })),
  subscriptionChangePreferences: SUBSCRIPTION_CHANGE_PREFERENCES.map((item) => ({
    key: item.key,
    label: item.label,
  })),
  contexts: SPENDING_CONTEXTS.map((item) => ({
    key: item.key,
    label: item.label,
  })),
  weeklyAimOptions: WEEKLY_AIM_OPTIONS.map((item) => ({
    key: item.key,
    label: item.label,
    amountPence: item.amountPence,
  })),
  reminderPreferences: REMINDER_PREFERENCES.map((item) => ({
    key: item.key,
    label: item.label,
  })),
};

function asText(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function parseOptions(
  value: unknown,
  allowedKeys: string[],
): QuestionnaireOption[] | null {
  if (!Array.isArray(value) || value.length !== allowedKeys.length) {
    return null;
  }

  const parsed: QuestionnaireOption[] = [];
  for (const key of allowedKeys) {
    const match = value.find(
      (item) =>
        typeof item === "object" &&
        item !== null &&
        "key" in item &&
        (item as { key: unknown }).key === key,
    ) as { key?: unknown; label?: unknown } | undefined;
    const label = asText(match?.label);
    if (!label) {
      return null;
    }
    parsed.push({ key, label });
  }

  return parsed;
}

export function parseQuestionnaireDefinition(
  value: unknown,
): QuestionnaireDefinition | null {
  if (typeof value !== "object" || value === null) {
    return null;
  }

  const record = value as Record<string, unknown>;
  const welcomeTitle = asText(record.welcomeTitle);
  const welcomeBody = asText(record.welcomeBody);
  const goalsHelper = asText(record.goalsHelper);
  const habitsHelper = asText(record.habitsHelper);
  const routineHelper = asText(record.routineHelper);
  const subscriptionsPrompt = asText(record.subscriptionsPrompt);
  const contextsHelper = asText(record.contextsHelper);
  const weeklyAimHelper = asText(record.weeklyAimHelper);
  const goals = parseOptions(
    record.goals,
    DEFAULT_QUESTIONNAIRE_DEFINITION.goals.map((item) => item.key),
  );
  const habits = parseOptions(
    record.habits,
    DEFAULT_QUESTIONNAIRE_DEFINITION.habits.map((item) => item.key),
  );
  const frequencies = parseOptions(
    record.frequencies,
    DEFAULT_QUESTIONNAIRE_DEFINITION.frequencies.map((item) => item.key),
  );
  const changePreferences = parseOptions(
    record.changePreferences,
    DEFAULT_QUESTIONNAIRE_DEFINITION.changePreferences.map((item) => item.key),
  );
  const subscriptionChangePreferences = parseOptions(
    record.subscriptionChangePreferences,
    DEFAULT_QUESTIONNAIRE_DEFINITION.subscriptionChangePreferences.map(
      (item) => item.key,
    ),
  );
  const contexts = parseOptions(
    record.contexts,
    DEFAULT_QUESTIONNAIRE_DEFINITION.contexts.map((item) => item.key),
  );
  const reminderPreferences = parseOptions(
    record.reminderPreferences,
    DEFAULT_QUESTIONNAIRE_DEFINITION.reminderPreferences.map((item) => item.key),
  );

  if (
    !welcomeTitle ||
    !welcomeBody ||
    !goalsHelper ||
    !habitsHelper ||
    !routineHelper ||
    !subscriptionsPrompt ||
    !contextsHelper ||
    !weeklyAimHelper ||
    !goals ||
    !habits ||
    !frequencies ||
    !changePreferences ||
    !subscriptionChangePreferences ||
    !contexts ||
    !reminderPreferences ||
    !Array.isArray(record.weeklyAimOptions)
  ) {
    return null;
  }

  const weeklyAimOptions: QuestionnaireWeeklyAimOption[] = [];
  for (const expected of DEFAULT_QUESTIONNAIRE_DEFINITION.weeklyAimOptions) {
    const match = record.weeklyAimOptions.find(
      (item) =>
        typeof item === "object" &&
        item !== null &&
        "key" in item &&
        (item as { key: unknown }).key === expected.key,
    ) as { label?: unknown; amountPence?: unknown } | undefined;
    const label = asText(match?.label);
    if (!label) {
      return null;
    }
    weeklyAimOptions.push({
      key: expected.key,
      label,
      amountPence: expected.amountPence,
    });
  }

  return {
    welcomeTitle,
    welcomeBody,
    goalsHelper,
    habitsHelper,
    routineHelper,
    subscriptionsPrompt,
    contextsHelper,
    weeklyAimHelper,
    goals,
    habits,
    frequencies,
    changePreferences,
    subscriptionChangePreferences,
    contexts,
    weeklyAimOptions,
    reminderPreferences,
  };
}
