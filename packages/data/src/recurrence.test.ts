import type { SupabaseClient } from "@supabase/supabase-js";
import {
  createRecurrenceOperations,
  isOccurrenceDue,
  occurrenceKeyFor,
  recurrenceSubmissionKey,
  type RecurringOpportunity,
} from "./recurrence";

const daily: RecurringOpportunity = {
  id: "opp-1",
  userId: "user-1",
  itemKey: "catalogue:Sn-001",
  itemCode: "Sn-001",
  displayName: "KitKat 4 Finger",
  categoryKey: "snacks-and-treats",
  usualAmountPence: 129,
  frequency: "daily",
  dueWeekday: null,
  dueDayOfMonth: null,
  dueTime: "09:00",
  status: "active",
  notificationsEnabled: false,
  createdAt: "2026-12-22T10:00:00.000Z",
  updatedAt: "2026-12-22T10:00:00.000Z",
};

describe("recurrence helpers", () => {
  it("uses a stable submission key for the same occurrence", () => {
    expect(recurrenceSubmissionKey("opp-1", "2026-12-22")).toBe(
      "recurrence:opp-1:2026-12-22",
    );
  });

  it("does not treat a paused opportunity as due", () => {
    expect(
      isOccurrenceDue(
        { ...daily, status: "paused" },
        new Date(2026, 11, 22, 10, 0),
      ),
    ).toBe(false);
  });

  it("prompts a daily opportunity after the chosen local time", () => {
    expect(isOccurrenceDue(daily, new Date(2026, 11, 22, 8, 59))).toBe(false);
    expect(isOccurrenceDue(daily, new Date(2026, 11, 22, 9, 0))).toBe(true);
    expect(occurrenceKeyFor(daily, new Date(2026, 11, 22, 9, 0))).toBe(
      "2026-12-22",
    );
  });

  it("prompts a weekly opportunity only on the chosen Monday-first weekday", () => {
    const weekly = { ...daily, frequency: "weekly" as const, dueWeekday: 2 };
    expect(occurrenceKeyFor(weekly, new Date(2026, 11, 22, 10, 0))).toBe(
      "2026-12-22",
    );
    expect(occurrenceKeyFor(weekly, new Date(2026, 11, 23, 10, 0))).toBeNull();
  });
});

describe("createRecurrenceOperations", () => {
  it("rejects recurrence access without a signed-in user", async () => {
    const from = jest.fn();
    const recurrence = createRecurrenceOperations({
      from,
    } as unknown as SupabaseClient);

    await expect(recurrence.listOpportunities("")).resolves.toEqual({
      ok: false,
      message: "Sign in to use recurring opportunities.",
    });
    expect(from).not.toHaveBeenCalled();
  });

  it("does not record a saving when an occurrence is declined", async () => {
    const insert = jest.fn(() => ({
      select: jest.fn(() => ({
        single: jest.fn().mockResolvedValue({
          data: {
            id: "occ-1",
            user_id: "user-1",
            opportunity_id: "opp-1",
            occurrence_key: "2026-12-22",
            response: "declined",
            recorded_event_id: null,
            created_at: "2026-12-22T10:00:00.000Z",
            updated_at: "2026-12-22T10:00:00.000Z",
          },
          error: null,
        }),
      })),
    }));
    const from = jest.fn((table: string) => {
      if (table === "recorded_events") {
        throw new Error("Declining must not record an event.");
      }
      return {
        select: jest.fn(() => ({
          eq: jest.fn(() => ({
            eq: jest.fn(() => ({
              eq: jest.fn(() => ({
                maybeSingle: jest.fn().mockResolvedValue({
                  data: null,
                  error: null,
                }),
              })),
            })),
          })),
        })),
        insert,
      };
    });
    const recurrence = createRecurrenceOperations({
      from,
    } as unknown as SupabaseClient);

    await expect(
      recurrence.respondWithoutRecording(
        "user-1",
        "opp-1",
        "2026-12-22",
        "declined",
      ),
    ).resolves.toEqual({
      ok: true,
      data: expect.objectContaining({
        response: "declined",
        recordedEventId: null,
      }),
    });
  });
});
