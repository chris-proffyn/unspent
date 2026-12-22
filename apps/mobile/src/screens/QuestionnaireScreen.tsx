import { useEffect, useMemo, useState } from "react";
import {
  DataAccessConfigError,
  DEFAULT_QUESTIONNAIRE_DEFINITION,
  SUBSCRIPTIONS_HABIT_KEY,
  emptyQuestionnaireAnswers,
  formatPenceAsGbp,
  parseGbpToPence,
  shouldSkipRoutineStep,
  type HabitChangePreference,
  type HabitFrequency,
  type QuestionnaireAnswers,
  type QuestionnaireDefinition,
  type QuestionnaireHabit,
  type QuestionnaireListedItem,
  type QuestionnaireRecord,
  type ReminderPreference,
  type PublishedCatalogueItem,
} from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { AuthField } from "../components/AuthField";
import { BrandHeader } from "../components/BrandHeader";
import { CheckRow } from "../components/CheckRow";
import { PrimaryButton } from "../components/PrimaryButton";
import { createMobileDataAccess } from "../auth/mobileDataAccess";

type QuestionnaireScreenProps = {
  userId: string;
  reviewMode?: boolean;
  onFinished: () => void;
};

type DefaultPrice = {
  amountPence: number | null;
  estimate: boolean;
};

function toggleLimited(values: string[], key: string, limit: number): string[] {
  if (values.includes(key)) {
    return values.filter((item) => item !== key);
  }
  if (values.length >= limit) {
    return values;
  }
  return [...values, key];
}

function toggleValue(values: string[], key: string): string[] {
  if (values.includes(key)) {
    return values.filter((item) => item !== key);
  }
  return [...values, key];
}

function toggleListedItem(
  items: QuestionnaireListedItem[],
  nextItem: QuestionnaireListedItem,
): QuestionnaireListedItem[] {
  if (items.some((item) => item.key === nextItem.key)) {
    return items.filter((item) => item.key !== nextItem.key);
  }
  if (
    items.some(
      (item) => item.label.toLowerCase() === nextItem.label.toLowerCase(),
    )
  ) {
    return items;
  }
  return [...items, nextItem];
}

function habitFromKey(
  key: string,
  existing: QuestionnaireHabit | undefined,
): QuestionnaireHabit {
  return (
    existing ?? {
      key,
      customLabel: null,
      frequency: null,
      typicalPricePence: null,
      priceUnknown: false,
      changePreference: null,
      listedItems: [],
    }
  );
}

export function QuestionnaireScreen({
  userId,
  reviewMode = false,
  onFinished,
}: QuestionnaireScreenProps) {
  const [step, setStep] = useState(reviewMode ? 7 : 0);
  const [answers, setAnswers] = useState<QuestionnaireAnswers>(
    emptyQuestionnaireAnswers(),
  );
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [customGoal, setCustomGoal] = useState("");
  const [goalAmount, setGoalAmount] = useState("");
  const [goalDate, setGoalDate] = useState("");
  const [customHabit, setCustomHabit] = useState("");
  const [customAim, setCustomAim] = useState("");
  const [priceInputs, setPriceInputs] = useState<Record<string, string>>({});
  const [defaults, setDefaults] = useState<Record<string, DefaultPrice>>({});
  const [subscriptionItems, setSubscriptionItems] = useState<
    PublishedCatalogueItem[]
  >([]);
  const [customSubscription, setCustomSubscription] = useState("");
  const [confirmSeed, setConfirmSeed] = useState(false);
  const [definition, setDefinition] = useState<QuestionnaireDefinition>(
    DEFAULT_QUESTIONNAIRE_DEFINITION,
  );

  const selectedGoalKeys = answers.goals.map((goal) => goal.key);
  const selectedHabitKeys = answers.notSureYet
    ? ["not-sure-yet"]
    : answers.habits.map((habit) => habit.key);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const dataAccess = createMobileDataAccess();
        const [result, definitionResult] = await Promise.all([
          dataAccess.questionnaire.loadQuestionnaire(userId),
          dataAccess.admin.loadQuestionnaireDefinition(userId),
        ]);
        if (cancelled) {
          return;
        }
        if (!definitionResult.ok) {
          setError(definitionResult.message);
          setLoading(false);
          return;
        }
        setDefinition(definitionResult.data);
        if (!result.ok) {
          setError(result.message);
          setLoading(false);
          return;
        }
        if (result.data) {
          applyRecord(result.data);
        }
        setError(null);
        setLoading(false);
      } catch (caught) {
        if (cancelled) {
          return;
        }
        setError(
          caught instanceof DataAccessConfigError
            ? caught.message
            : "Your questionnaire answers could not be loaded. Check your connection and try again.",
        );
        setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  useEffect(() => {
    if (step !== 3 || shouldSkipRoutineStep(answers)) {
      return;
    }

    let cancelled = false;

    async function loadDefaults() {
      try {
        const dataAccess = createMobileDataAccess();
        const next: Record<string, DefaultPrice> = {};
        for (const habit of answers.habits) {
          if (
            habit.key === "something-else" ||
            habit.key === SUBSCRIPTIONS_HABIT_KEY ||
            !definition.habits.some((item) => item.key === habit.key)
          ) {
            next[habit.key] = { amountPence: null, estimate: false };
            continue;
          }
          const listed = await dataAccess.publishedCatalogue.listPublishedItems(
            userId,
            habit.key,
          );
          if (!listed.ok || listed.data.length === 0) {
            next[habit.key] = { amountPence: null, estimate: false };
            continue;
          }
          const first = listed.data[0];
          next[habit.key] = {
            amountPence: first.streetPricePence,
            estimate: (first.streetPriceBasis ?? "")
              .trim()
              .toLowerCase() === "estimate",
          };
        }
        if (!cancelled) {
          setDefaults(next);
        }
      } catch {
        if (!cancelled) {
          setDefaults({});
        }
      }
    }

    void loadDefaults();
    return () => {
      cancelled = true;
    };
  }, [answers, step, userId]);

  useEffect(() => {
    if (
      step !== 3 ||
      !answers.habits.some((habit) => habit.key === SUBSCRIPTIONS_HABIT_KEY)
    ) {
      return;
    }

    let cancelled = false;

    async function loadSubscriptions() {
      try {
        const dataAccess = createMobileDataAccess();
        const listed = await dataAccess.publishedCatalogue.listPublishedItems(
          userId,
          SUBSCRIPTIONS_HABIT_KEY,
        );
        if (!cancelled) {
          setSubscriptionItems(listed.ok ? listed.data : []);
          if (!listed.ok) {
            setError(listed.message);
          }
        }
      } catch {
        if (!cancelled) {
          setSubscriptionItems([]);
          setError(
            "Subscriptions could not be loaded. Check your connection and try again.",
          );
        }
      }
    }

    void loadSubscriptions();
    return () => {
      cancelled = true;
    };
  }, [answers.habits, step, userId]);

  function applyRecord(record: QuestionnaireRecord) {
    setAnswers(record.answers);
    setStep(reviewMode ? 7 : record.currentStep);
    const primary = record.answers.goals[0];
    setCustomGoal(primary?.customLabel ?? "");
    setGoalAmount(
      primary?.targetAmountPence
        ? (primary.targetAmountPence / 100).toFixed(2)
        : "",
    );
    setGoalDate(primary?.targetDate ?? "");
    setCustomHabit(
      record.answers.habits.find((habit) => habit.key === "something-else")
        ?.customLabel ?? "",
    );
    setCustomAim(
      record.answers.weeklyAim.amountPence
        ? (record.answers.weeklyAim.amountPence / 100).toFixed(2)
        : "",
    );
    const prices: Record<string, string> = {};
    for (const habit of record.answers.habits) {
      if (habit.typicalPricePence) {
        prices[habit.key] = (habit.typicalPricePence / 100).toFixed(2);
      }
    }
    setPriceInputs(prices);
    setConfirmSeed(record.seedConfirmed);
  }

  async function persist(nextStep: number, nextAnswers = answers) {
    setSaving(true);
    setError(null);
    try {
      const dataAccess = createMobileDataAccess();
      const result = await dataAccess.questionnaire.saveProgress(
        userId,
        nextStep,
        nextAnswers,
      );
      setSaving(false);
      if (!result.ok) {
        setError(result.message);
        return false;
      }
      setAnswers(result.data.answers);
      setStep(nextStep);
      return true;
    } catch (caught) {
      setSaving(false);
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Your questionnaire answers could not be saved. Check your connection and try again.",
      );
      return false;
    }
  }

  async function skipQuestionnaire() {
    setSaving(true);
    setError(null);
    try {
      const dataAccess = createMobileDataAccess();
      const result = await dataAccess.questionnaire.dismissQuestionnaire(userId);
      setSaving(false);
      if (!result.ok) {
        setError(result.message);
        return;
      }
      onFinished();
    } catch (caught) {
      setSaving(false);
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "The questionnaire could not be skipped. Check your connection and try again.",
      );
    }
  }

  function withPrimaryGoalDetails(
    nextAnswers: QuestionnaireAnswers,
  ): QuestionnaireAnswers {
    if (nextAnswers.goals.length === 0) {
      return nextAnswers;
    }
    const amount = goalAmount.trim() ? parseGbpToPence(goalAmount) : null;
    return {
      ...nextAnswers,
      goals: nextAnswers.goals.map((goal, index) =>
        index === 0
          ? {
              ...goal,
              customLabel: customGoal.trim() || goal.customLabel,
              targetAmountPence:
                amount && amount > 0 ? amount : goal.targetAmountPence,
              targetDate: goalDate.trim() || null,
            }
          : goal,
      ),
    };
  }

  async function goNext() {
    if (step === 0) {
      await persist(1);
      return;
    }
    if (step === 1) {
      await persist(2, withPrimaryGoalDetails(answers));
      return;
    }
    if (step === 2) {
      const nextAnswers = {
        ...answers,
        habits: answers.habits.map((habit) =>
          habit.key === "something-else"
            ? { ...habit, customLabel: customHabit.trim() || null }
            : habit,
        ),
      };
      await persist(shouldSkipRoutineStep(nextAnswers) ? 4 : 3, nextAnswers);
      return;
    }
    if (step === 3) {
      const nextHabits = answers.habits.map((habit) => {
        if (habit.key === SUBSCRIPTIONS_HABIT_KEY) {
          return {
            ...habit,
            frequency: null,
            typicalPricePence: null,
            priceUnknown: false,
            listedItems: habit.listedItems ?? [],
          };
        }
        const typed = priceInputs[habit.key]?.trim();
        if (habit.priceUnknown) {
          return { ...habit, typicalPricePence: null, priceUnknown: true };
        }
        if (!typed) {
          return habit;
        }
        const parsed = parseGbpToPence(typed);
        if (parsed === null || parsed <= 0) {
          return habit;
        }
        return {
          ...habit,
          typicalPricePence: parsed,
          priceUnknown: false,
        };
      });
      await persist(4, { ...answers, habits: nextHabits });
      return;
    }
    if (step === 4) {
      await persist(5);
      return;
    }
    if (step === 5) {
      await persist(6);
      return;
    }
    if (step === 6) {
      await persist(7);
      return;
    }
    if (step === 7) {
      setStep(8);
    }
  }

  async function goBack() {
    if (step <= 0) {
      return;
    }
    if (step === 4 && shouldSkipRoutineStep(answers)) {
      await persist(2);
      return;
    }
    if (step === 8) {
      setStep(7);
      return;
    }
    await persist(step - 1);
  }

  async function finish(createFavourites: boolean) {
    setSaving(true);
    setError(null);
    try {
      const dataAccess = createMobileDataAccess();
      const completed = await dataAccess.questionnaire.completeQuestionnaire(
        userId,
        answers,
        createFavourites,
      );
      if (!completed.ok) {
        setSaving(false);
        setError(completed.message);
        return;
      }
      if (createFavourites) {
        const seeded = await dataAccess.questionnaire.seedStartingFavourites(
          userId,
          true,
        );
        if (!seeded.ok) {
          setSaving(false);
          setError(seeded.message);
          return;
        }
        const seededPots = await dataAccess.questionnaire.seedStartingPots(
          userId,
          true,
        );
        if (!seededPots.ok) {
          setSaving(false);
          setError(seededPots.message);
          return;
        }
      }
      setSaving(false);
      onFinished();
    } catch (caught) {
      setSaving(false);
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Your questionnaire answers could not be saved. Check your connection and try again.",
      );
    }
  }

  const progressLabel = useMemo(() => {
    if (step === 0) {
      return "Welcome";
    }
    if (step >= 7) {
      return "Review";
    }
    return `${step} of 6`;
  }, [step]);

  if (loading) {
    return (
      <View style={styles.screen}>
        <BrandHeader />
        <Text style={styles.body}>Loading your questionnaire…</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <BrandHeader />
      <Text style={styles.kicker}>{progressLabel}</Text>
      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.error}>
          {error}
        </Text>
      ) : null}

      {step === 0 ? (
        <>
          <Text style={styles.title}>{definition.welcomeTitle}</Text>
          <Text style={styles.body}>{definition.welcomeBody}</Text>
          <PrimaryButton
            disabled={saving}
            label="Let's go"
            onPress={() => {
              void goNext();
            }}
          />
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              void skipQuestionnaire();
            }}
            style={styles.link}
          >
            <Text style={styles.linkLabel}>Skip for now</Text>
          </Pressable>
        </>
      ) : null}

      {step === 1 ? (
        <>
          <Text style={styles.title}>What would you love to save for?</Text>
          <Text style={styles.body}>{definition.goalsHelper}</Text>
          {definition.goals.map((goal) => (
            <CheckRow
              checked={selectedGoalKeys.includes(goal.key)}
              key={goal.key}
              label={goal.label}
              onToggle={() => {
                const nextKeys = toggleLimited(selectedGoalKeys, goal.key, 3);
                setAnswers({
                  ...answers,
                  goals: nextKeys.map((key) => {
                    const existing = answers.goals.find((item) => item.key === key);
                    return (
                      existing ?? {
                        key,
                        customLabel: null,
                        targetAmountPence: null,
                        targetDate: null,
                      }
                    );
                  }),
                });
              }}
            />
          ))}
          {answers.goals[0] ? (
            <>
              <AuthField
                label="Give your first goal a name (optional)"
                onChangeText={setCustomGoal}
                value={customGoal}
              />
              <AuthField
                keyboardType="decimal-pad"
                label="Target amount in pounds (optional)"
                onChangeText={setGoalAmount}
                value={goalAmount}
              />
              <AuthField
                label="Target date YYYY-MM-DD (optional)"
                onChangeText={setGoalDate}
                value={goalDate}
              />
            </>
          ) : null}
        </>
      ) : null}

      {step === 2 ? (
        <>
          <Text style={styles.title}>
            Which little purchases could add up for you?
          </Text>
          <Text style={styles.body}>{definition.habitsHelper}</Text>
          {definition.habits.map((habit) => (
            <CheckRow
              checked={selectedHabitKeys.includes(habit.key)}
              key={habit.key}
              label={habit.label}
              onToggle={() => {
                if (habit.key === "not-sure-yet") {
                  setAnswers({
                    ...answers,
                    notSureYet: !answers.notSureYet,
                    habits: [],
                  });
                  return;
                }
                const current = answers.notSureYet ? [] : selectedHabitKeys;
                const nextKeys = toggleValue(current, habit.key);
                setAnswers({
                  ...answers,
                  notSureYet: false,
                  habits: nextKeys.map((key) =>
                    habitFromKey(
                      key,
                      answers.habits.find((item) => item.key === key),
                    ),
                  ),
                });
              }}
            />
          ))}
          {selectedHabitKeys.includes("something-else") ? (
            <AuthField
              label="Name that purchase"
              onChangeText={setCustomHabit}
              value={customHabit}
            />
          ) : null}
        </>
      ) : null}

      {step === 3 ? (
        <>
          <Text style={styles.title}>What's your usual routine?</Text>
          <Text style={styles.body}>{definition.routineHelper}</Text>
          {answers.habits.map((habit) => {
            const label =
              definition.habits.find((item) => item.key === habit.key)
                ?.label ?? habit.customLabel ?? habit.key;
            const fallback = defaults[habit.key];
            if (habit.key === SUBSCRIPTIONS_HABIT_KEY) {
              const listedItems = habit.listedItems ?? [];
              return (
                <View key={habit.key} style={styles.card}>
                  <Text style={styles.cardTitle}>{label}</Text>
                  <Text style={styles.body}>{definition.subscriptionsPrompt}</Text>
                  {subscriptionItems.map((item) => (
                    <CheckRow
                      checked={listedItems.some(
                        (listed) => listed.key === item.itemCode,
                      )}
                      key={item.itemCode}
                      label={item.displayName}
                      onToggle={() => {
                        setAnswers({
                          ...answers,
                          habits: answers.habits.map((entry) =>
                            entry.key === habit.key
                              ? {
                                  ...entry,
                                  listedItems: toggleListedItem(listedItems, {
                                    key: item.itemCode,
                                    label: item.displayName,
                                    source: "catalogue",
                                  }),
                                }
                              : entry,
                          ),
                        });
                      }}
                    />
                  ))}
                  {listedItems
                    .filter((item) => item.source === "custom")
                    .map((item) => (
                      <CheckRow
                        checked
                        key={item.key}
                        label={item.label}
                        onToggle={() => {
                          setAnswers({
                            ...answers,
                            habits: answers.habits.map((entry) =>
                              entry.key === habit.key
                                ? {
                                    ...entry,
                                    listedItems: listedItems.filter(
                                      (listed) => listed.key !== item.key,
                                    ),
                                  }
                                : entry,
                            ),
                          });
                        }}
                      />
                    ))}
                  <AuthField
                    label="Add a subscription"
                    onChangeText={setCustomSubscription}
                    value={customSubscription}
                  />
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => {
                      const name = customSubscription.trim();
                      if (!name) {
                        return;
                      }
                      setAnswers({
                        ...answers,
                        habits: answers.habits.map((entry) =>
                          entry.key === habit.key
                            ? {
                                ...entry,
                                listedItems: toggleListedItem(listedItems, {
                                  key: `custom:${name.toLowerCase().replace(/\s+/g, "-")}`,
                                  label: name,
                                  source: "custom",
                                }),
                              }
                            : entry,
                        ),
                      });
                      setCustomSubscription("");
                    }}
                    style={styles.link}
                  >
                    <Text style={styles.linkLabel}>Add this subscription</Text>
                  </Pressable>
                  <Text style={styles.body}>What might you like to do?</Text>
                  {definition.subscriptionChangePreferences.map((preference) => (
                    <CheckRow
                      checked={habit.changePreference === preference.key}
                      key={preference.key}
                      label={preference.label}
                      onToggle={() => {
                        setAnswers({
                          ...answers,
                          habits: answers.habits.map((entry) =>
                            entry.key === habit.key
                              ? {
                                  ...entry,
                                  changePreference:
                                    entry.changePreference === preference.key
                                      ? null
                                      : (preference.key as HabitChangePreference),
                                }
                              : entry,
                          ),
                        });
                      }}
                    />
                  ))}
                </View>
              );
            }
            return (
              <View key={habit.key} style={styles.card}>
                <Text style={styles.cardTitle}>{label}</Text>
                <Text style={styles.body}>How often do you usually buy it?</Text>
                {definition.frequencies.map((frequency) => (
                  <CheckRow
                    checked={habit.frequency === frequency.key}
                    key={frequency.key}
                    label={frequency.label}
                    onToggle={() => {
                      setAnswers({
                        ...answers,
                        habits: answers.habits.map((item) =>
                          item.key === habit.key
                            ? {
                                ...item,
                                frequency:
                                  item.frequency === frequency.key
                                    ? null
                                    : (frequency.key as HabitFrequency),
                              }
                            : item,
                        ),
                      });
                    }}
                  />
                ))}
                <Text style={styles.body}>What does it normally cost?</Text>
                {fallback?.amountPence ? (
                  <Text style={styles.body}>
                    Suggested default {formatPenceAsGbp(fallback.amountPence)}
                    {fallback.estimate ? " (estimate)" : ""}. Confirm it, adjust
                    it, or choose not sure.
                  </Text>
                ) : (
                  <Text style={styles.body}>
                    No reliable price is available. Enter a price or choose not
                    sure.
                  </Text>
                )}
                <AuthField
                  keyboardType="decimal-pad"
                  label="Typical price in pounds"
                  onChangeText={(value) => {
                    setPriceInputs({ ...priceInputs, [habit.key]: value });
                    setAnswers({
                      ...answers,
                      habits: answers.habits.map((item) =>
                        item.key === habit.key
                          ? { ...item, priceUnknown: false }
                          : item,
                      ),
                    });
                  }}
                  value={priceInputs[habit.key] ?? ""}
                />
                {fallback?.amountPence ? (
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => {
                      setPriceInputs({
                        ...priceInputs,
                        [habit.key]: (fallback.amountPence! / 100).toFixed(2),
                      });
                    }}
                    style={styles.link}
                  >
                    <Text style={styles.linkLabel}>Use the suggested price</Text>
                  </Pressable>
                ) : null}
                <CheckRow
                  checked={habit.priceUnknown}
                  label="Not sure"
                  onToggle={() => {
                    setAnswers({
                      ...answers,
                      habits: answers.habits.map((item) =>
                        item.key === habit.key
                          ? {
                              ...item,
                              priceUnknown: !item.priceUnknown,
                              typicalPricePence: null,
                            }
                          : item,
                      ),
                    });
                    setPriceInputs({ ...priceInputs, [habit.key]: "" });
                  }}
                />
                <Text style={styles.body}>What might you like to do?</Text>
                {definition.changePreferences.map((preference) => (
                  <CheckRow
                    checked={habit.changePreference === preference.key}
                    key={preference.key}
                    label={preference.label}
                    onToggle={() => {
                      setAnswers({
                        ...answers,
                        habits: answers.habits.map((item) =>
                          item.key === habit.key
                            ? {
                                ...item,
                                changePreference:
                                  item.changePreference === preference.key
                                    ? null
                                    : (preference.key as HabitChangePreference),
                              }
                            : item,
                        ),
                      });
                    }}
                  />
                ))}
              </View>
            );
          })}
        </>
      ) : null}

      {step === 4 ? (
        <>
          <Text style={styles.title}>
            When do these little purchases usually happen?
          </Text>
          <Text style={styles.body}>
            {definition.contextsHelper} These answers are stored only.
          </Text>
          {definition.contexts.map((context) => (
            <CheckRow
              checked={answers.contexts.includes(context.key)}
              key={context.key}
              label={context.label}
              onToggle={() => {
                setAnswers({
                  ...answers,
                  contexts: answers.contexts.includes(context.key)
                    ? answers.contexts.filter((item) => item !== context.key)
                    : [...answers.contexts, context.key],
                });
              }}
            />
          ))}
        </>
      ) : null}

      {step === 5 ? (
        <>
          <Text style={styles.title}>What would feel like a good week?</Text>
          <Text style={styles.body}>{definition.weeklyAimHelper}</Text>
          {definition.weeklyAimOptions.map((option) => (
            <CheckRow
              checked={
                option.key === "none"
                  ? answers.weeklyAim.state === "declined"
                  : option.amountPence !== null
                    ? answers.weeklyAim.amountPence === option.amountPence
                    : answers.weeklyAim.state === "set" &&
                      !definition.weeklyAimOptions.some(
                        (item) =>
                          item.amountPence === answers.weeklyAim.amountPence,
                      )
              }
              key={option.key}
              label={option.label}
              onToggle={() => {
                if (option.key === "none") {
                  setAnswers({
                    ...answers,
                    weeklyAim: { state: "declined", amountPence: null },
                  });
                  return;
                }
                if (option.amountPence) {
                  setAnswers({
                    ...answers,
                    weeklyAim: {
                      state: "set",
                      amountPence: option.amountPence,
                    },
                  });
                  return;
                }
                setAnswers({
                  ...answers,
                  weeklyAim: { state: "set", amountPence: null },
                });
              }}
            />
          ))}
          <AuthField
            keyboardType="decimal-pad"
            label="My own weekly amount in pounds"
            onChangeText={(value) => {
              setCustomAim(value);
              const parsed = parseGbpToPence(value);
              setAnswers({
                ...answers,
                weeklyAim:
                  parsed !== null && parsed > 0
                    ? { state: "set", amountPence: parsed }
                    : { state: "unanswered", amountPence: null },
              });
            }}
            value={customAim}
          />
        </>
      ) : null}

      {step === 6 ? (
        <>
          <Text style={styles.title}>How can we help you stay on track?</Text>
          <Text style={styles.body}>
            We'll work around you. A reminder preference is not notification
            permission.
          </Text>
          {definition.reminderPreferences.map((preference) => (
            <CheckRow
              checked={answers.reminderPreference === preference.key}
              key={preference.key}
              label={preference.label}
              onToggle={() => {
                setAnswers({
                  ...answers,
                  reminderPreference:
                    answers.reminderPreference === preference.key
                      ? null
                      : (preference.key as ReminderPreference),
                });
              }}
            />
          ))}
        </>
      ) : null}

      {step === 7 ? (
        <>
          <Text style={styles.title}>You're off to a great start!</Text>
          <Text style={styles.body}>
            Review your answers. Unspent stores only what you choose to share.
            Nothing here records an unspent amount.
          </Text>
          <Text style={styles.body}>
            Goals:{" "}
            {answers.goals.length
              ? answers.goals
                  .map(
                    (goal) =>
                      definition.goals.find((item) => item.key === goal.key)
                        ?.label ?? goal.key,
                  )
                  .join(", ")
              : "None chosen"}
          </Text>
          <Text style={styles.body}>
            Habits:{" "}
            {answers.notSureYet
              ? "Not sure yet"
              : answers.habits.length
                ? answers.habits
                    .map((habit) => {
                      const habitLabel =
                        habit.customLabel ||
                        definition.habits.find(
                          (item) => item.key === habit.key,
                        )?.label ||
                        habit.key;
                      if (
                        habit.key === SUBSCRIPTIONS_HABIT_KEY &&
                        habit.listedItems.length
                      ) {
                        return `${habitLabel}: ${habit.listedItems
                          .map((item) => item.label)
                          .join(", ")}`;
                      }
                      return habitLabel;
                    })
                    .join(", ")
                : "None chosen"}
          </Text>
          <Text style={styles.body}>
            Weekly aim:{" "}
            {answers.weeklyAim.state === "set" && answers.weeklyAim.amountPence
              ? formatPenceAsGbp(answers.weeklyAim.amountPence)
              : answers.weeklyAim.state === "declined"
                ? "No target yet"
                : "Unanswered"}
          </Text>
        </>
      ) : null}

      {step === 8 ? (
        <>
          <Text style={styles.title}>Create starting favourites and pots?</Text>
          <Text style={styles.body}>
            After you confirm, Unspent can add starting favourites from the
            habits you chose and starting pots from the goals you chose.
            Recurring opportunities are created later, after you choose a due
            day and time. Nothing is created without your confirmation, and
            this does not record an unspent amount.
          </Text>
          <CheckRow
            checked={confirmSeed}
            label="Create starting favourites and pots from my answers"
            onToggle={() => {
              setConfirmSeed(!confirmSeed);
            }}
          />
          <PrimaryButton
            disabled={saving}
            label={
              confirmSeed
                ? "Confirm and create favourites and pots"
                : "Save answers without creating favourites or pots"
            }
            onPress={() => {
              void finish(confirmSeed);
            }}
          />
        </>
      ) : null}

      {step > 0 && step < 8 ? (
        <>
          <View style={styles.spacer} />
          <PrimaryButton
            disabled={saving}
            label={step === 7 ? "Continue" : "Next"}
            onPress={() => {
              void goNext();
            }}
          />
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              void goNext();
            }}
            style={styles.link}
          >
            <Text style={styles.linkLabel}>Skip this question</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              void goBack();
            }}
            style={styles.link}
          >
            <Text style={styles.linkLabel}>Back</Text>
          </Pressable>
        </>
      ) : null}

      {step === 8 ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            void goBack();
          }}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Back</Text>
        </Pressable>
      ) : null}

      {reviewMode && step === 7 ? (
        <Pressable
          accessibilityRole="button"
          onPress={onFinished}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Back to workspace</Text>
        </Pressable>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: brandTokens.light,
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
  kicker: {
    color: brandTokens.dark,
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12,
  },
  title: {
    color: brandTokens.dark,
    fontSize: 28,
    fontWeight: "600",
    marginBottom: 12,
  },
  body: {
    color: brandTokens.dark,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  error: {
    color: brandTokens.dark,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  card: {
    marginBottom: 24,
  },
  cardTitle: {
    color: brandTokens.dark,
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 12,
  },
  spacer: {
    height: 12,
  },
  link: {
    justifyContent: "center",
    marginTop: 8,
    minHeight: 44,
  },
  linkLabel: {
    color: brandTokens.dark,
    fontSize: 16,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});
