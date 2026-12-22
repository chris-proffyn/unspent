import type { SupabaseClient } from "@supabase/supabase-js";
import {
  calculateDashboardTotals,
  createDashboardOperations,
  startOfLocalWeekMonday,
} from "./dashboard";

describe("dashboard helpers", () => {
  it("starts the week on Monday in the local timezone", () => {
    expect(startOfLocalWeekMonday(new Date(2026, 11, 22))).toBe("2026-12-21");
    expect(startOfLocalWeekMonday(new Date(2026, 11, 21))).toBe("2026-12-21");
    expect(startOfLocalWeekMonday(new Date(2026, 11, 20))).toBe("2026-12-14");
  });

  it("keeps recorded and allocated totals distinct and recalculates from remaining events", () => {
    const totals = calculateDashboardTotals(
      [
        { id: "event-1", eventDate: "2026-12-22", confirmedAmountPence: 129 },
        { id: "event-2", eventDate: "2026-12-21", confirmedAmountPence: 200 },
        { id: "event-3", eventDate: "2026-11-30", confirmedAmountPence: 50 },
      ],
      [{ recordedEventId: "event-1", amountPence: 50 }],
      new Date(2026, 11, 22),
    );

    expect(totals.recorded).toEqual({
      dayPence: 129,
      weekPence: 329,
      monthPence: 329,
      lifetimePence: 379,
    });
    expect(totals.allocated).toEqual({
      dayPence: 50,
      weekPence: 50,
      monthPence: 50,
      lifetimePence: 50,
    });
  });

  it("does not count a deleted event after recalculation", () => {
    const remaining = calculateDashboardTotals(
      [{ id: "event-2", eventDate: "2026-12-21", confirmedAmountPence: 200 }],
      [],
      new Date(2026, 11, 22),
    );

    expect(remaining.recorded.lifetimePence).toBe(200);
    expect(remaining.recorded.dayPence).toBe(0);
  });
});

describe("createDashboardOperations", () => {
  it("rejects dashboard access without a signed-in user", async () => {
    const from = jest.fn();
    const dashboard = createDashboardOperations({
      from,
    } as unknown as SupabaseClient);

    await expect(dashboard.loadTotals("")).resolves.toEqual({
      ok: false,
      message: "Sign in to see your totals.",
    });
    expect(from).not.toHaveBeenCalled();
  });

  it("fails clearly when totals cannot be loaded", async () => {
    const dashboard = createDashboardOperations({
      from: jest.fn(() => ({
        select: jest.fn(() => ({
          eq: jest.fn().mockResolvedValue({
            data: null,
            error: { message: "network" },
          }),
        })),
      })),
    } as unknown as SupabaseClient);

    await expect(dashboard.loadTotals("user-1")).resolves.toEqual({
      ok: false,
      message:
        "Your totals could not be loaded. Check your connection and try again.",
    });
  });
});
