import {
  emptyQuestionnaireAnswers,
  normaliseQuestionnaireAnswers,
  shouldShowQuestionnaire,
  shouldSkipRoutineStep,
  startingFavouriteCategoryKeys,
  startingPotInputs,
  validateQuestionnaireAnswers,
  type QuestionnaireRecord,
} from "./questionnaire";
import { createQuestionnaireOperations } from "./questionnaire";
import type { SupabaseClient } from "@supabase/supabase-js";

describe("questionnaire helpers", () => {
  it("stores a missing weekly aim as unanswered, not as zero", () => {
    const answers = normaliseQuestionnaireAnswers({
      weeklyAim: { state: "set", amountPence: 0 },
    });

    expect(answers.weeklyAim).toEqual({
      state: "unanswered",
      amountPence: null,
    });
  });

  it("keeps a declined weekly aim distinct from zero", () => {
    const answers = normaliseQuestionnaireAnswers({
      weeklyAim: { state: "declined", amountPence: 0 },
    });

    expect(answers.weeklyAim.state).toBe("declined");
    expect(answers.weeklyAim.amountPence).toBeNull();
  });

  it("limits goals and habits to three", () => {
    const answers = normaliseQuestionnaireAnswers({
      goals: [
        { key: "holiday" },
        { key: "little-treat" },
        { key: "big-purchase" },
        { key: "emergency-cushion" },
      ],
      habits: [
        { key: "snacks-and-treats" },
        { key: "lunch-on-the-go" },
        { key: "shopping" },
        { key: "entertainment" },
      ],
    });

    expect(answers.goals).toHaveLength(3);
    expect(answers.habits).toHaveLength(3);
  });

  it("skips the routine step when habits are unanswered or not sure yet", () => {
    expect(shouldSkipRoutineStep(emptyQuestionnaireAnswers())).toBe(true);
    expect(
      shouldSkipRoutineStep({
        ...emptyQuestionnaireAnswers(),
        notSureYet: true,
      }),
    ).toBe(true);
  });

  it("shows the questionnaire until it is answered or dismissed", () => {
    expect(shouldShowQuestionnaire(null)).toBe(true);
    expect(
      shouldShowQuestionnaire({
        status: "in_progress",
      } as QuestionnaireRecord),
    ).toBe(true);
    expect(
      shouldShowQuestionnaire({
        status: "completed",
      } as QuestionnaireRecord),
    ).toBe(false);
    expect(
      shouldShowQuestionnaire({
        status: "dismissed",
      } as QuestionnaireRecord),
    ).toBe(false);
  });

  it("does not treat a missing price as zero", () => {
    const answers = normaliseQuestionnaireAnswers({
      habits: [
        {
          key: "snacks-and-treats",
          typicalPricePence: 0,
          priceUnknown: true,
        },
      ],
    });

    expect(answers.habits[0]?.typicalPricePence).toBeNull();
    expect(answers.habits[0]?.priceUnknown).toBe(true);
  });

  it("selects starting favourite categories only from catalogue habits", () => {
    expect(
      startingFavouriteCategoryKeys({
        ...emptyQuestionnaireAnswers(),
        habits: [
          {
            key: "snacks-and-treats",
            customLabel: null,
            frequency: null,
            typicalPricePence: null,
            priceUnknown: false,
            changePreference: null,
          },
          {
            key: "something-else",
            customLabel: "Magazines",
            frequency: null,
            typicalPricePence: null,
            priceUnknown: false,
            changePreference: null,
          },
        ],
      }),
    ).toEqual(["snacks-and-treats"]);
  });

  it("creates starting pots from named goals and skips just seeing what adds up", () => {
    expect(
      startingPotInputs({
        ...emptyQuestionnaireAnswers(),
        goals: [
          {
            key: "holiday",
            customLabel: "Cornwall",
            targetAmountPence: 20000,
            targetDate: "2027-06-01",
          },
          {
            key: "just-see-what-adds-up",
            customLabel: null,
            targetAmountPence: null,
            targetDate: null,
          },
        ],
      }),
    ).toEqual([
      {
        name: "Cornwall",
        targetAmountPence: 20000,
        targetDate: "2027-06-01",
      },
    ]);
  });

  it("treats an invalid weekly aim as unanswered rather than zero", () => {
    const result = validateQuestionnaireAnswers({
      ...emptyQuestionnaireAnswers(),
      weeklyAim: { state: "set", amountPence: -1 },
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.weeklyAim).toEqual({
        state: "unanswered",
        amountPence: null,
      });
    }
  });
});

describe("questionnaire operations", () => {
  it("rejects unauthenticated access", async () => {
    const operations = createQuestionnaireOperations({} as SupabaseClient);
    const loaded = await operations.loadQuestionnaire("");
    const seeded = await operations.seedStartingFavourites("", true);

    expect(loaded.ok).toBe(false);
    expect(seeded.ok).toBe(false);
  });

  it("does not seed favourites without confirmation", async () => {
    const operations = createQuestionnaireOperations({} as SupabaseClient);
    const result = await operations.seedStartingFavourites("user-1", false);
    const pots = await operations.seedStartingPots("user-1", false);

    expect(result).toEqual({
      ok: false,
      message:
        "Confirm before Unspent creates starting favourites from your answers.",
    });
    expect(pots).toEqual({
      ok: false,
      message: "Confirm before Unspent creates starting pots from your answers.",
    });
  });
});
