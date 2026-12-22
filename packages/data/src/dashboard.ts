import type { SupabaseClient } from "@supabase/supabase-js";
import type { AuthResult } from "./auth";
import { localToday } from "./recording";

export type DashboardPeriodTotals = {
  dayPence: number;
  weekPence: number;
  monthPence: number;
  lifetimePence: number;
};

export type DashboardTotals = {
  recorded: DashboardPeriodTotals;
  allocated: DashboardPeriodTotals;
};

export type DashboardEvent = {
  id: string;
  eventDate: string;
  confirmedAmountPence: number;
};

export type DashboardAllocation = {
  recordedEventId: string;
  amountPence: number;
};

function parseLocalDate(isoDate: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return null;
  }
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function startOfLocalWeekMonday(now = new Date()): string {
  const local = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekday = local.getDay();
  const daysFromMonday = weekday === 0 ? 6 : weekday - 1;
  local.setDate(local.getDate() - daysFromMonday);
  return localToday(local);
}

export function startOfLocalMonth(now = new Date()): string {
  return localToday(new Date(now.getFullYear(), now.getMonth(), 1));
}

function emptyTotals(): DashboardPeriodTotals {
  return {
    dayPence: 0,
    weekPence: 0,
    monthPence: 0,
    lifetimePence: 0,
  };
}

function addToPeriods(
  totals: DashboardPeriodTotals,
  eventDate: string,
  amountPence: number,
  today: string,
  weekStart: string,
  monthStart: string,
) {
  totals.lifetimePence += amountPence;
  if (eventDate === today) {
    totals.dayPence += amountPence;
  }
  if (eventDate >= weekStart && eventDate <= today) {
    totals.weekPence += amountPence;
  }
  if (eventDate >= monthStart && eventDate <= today) {
    totals.monthPence += amountPence;
  }
}

export function calculateDashboardTotals(
  events: DashboardEvent[],
  allocations: DashboardAllocation[],
  now = new Date(),
): DashboardTotals {
  const today = localToday(now);
  const weekStart = startOfLocalWeekMonday(now);
  const monthStart = startOfLocalMonth(now);
  const recorded = emptyTotals();
  const allocated = emptyTotals();
  const eventsById = new Map(events.map((event) => [event.id, event]));

  for (const event of events) {
    if (!parseLocalDate(event.eventDate)) {
      continue;
    }
    addToPeriods(
      recorded,
      event.eventDate,
      event.confirmedAmountPence,
      today,
      weekStart,
      monthStart,
    );
  }

  for (const allocation of allocations) {
    const event = eventsById.get(allocation.recordedEventId);
    if (!event || !parseLocalDate(event.eventDate)) {
      continue;
    }
    addToPeriods(
      allocated,
      event.eventDate,
      allocation.amountPence,
      today,
      weekStart,
      monthStart,
    );
  }

  return { recorded, allocated };
}

function requireSignedIn(userId: string): AuthResult<string> {
  if (!userId.trim()) {
    return {
      ok: false,
      message: "Sign in to see your totals.",
    };
  }

  return { ok: true, data: userId };
}

function mapDashboardFailure(error: unknown): AuthResult<never> {
  const fallback =
    "Your totals could not be loaded. Check your connection and try again.";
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

export function createDashboardOperations(client: SupabaseClient) {
  return {
    async loadTotals(
      userId: string,
      now = new Date(),
    ): Promise<AuthResult<DashboardTotals>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const events = await client
          .from("recorded_events")
          .select("id, event_date, confirmed_amount_pence")
          .eq("user_id", signedIn.data);
        if (events.error) {
          return mapDashboardFailure(events.error);
        }

        const allocations = await client
          .from("pot_allocations")
          .select("recorded_event_id, amount_pence")
          .eq("user_id", signedIn.data);
        if (allocations.error) {
          return mapDashboardFailure(allocations.error);
        }

        return {
          ok: true,
          data: calculateDashboardTotals(
            (events.data ?? []).map((row) => {
              const event = row as {
                id: string;
                event_date: string;
                confirmed_amount_pence: number;
              };
              return {
                id: event.id,
                eventDate: event.event_date,
                confirmedAmountPence: event.confirmed_amount_pence,
              };
            }),
            (allocations.data ?? []).map((row) => {
              const allocation = row as {
                recorded_event_id: string;
                amount_pence: number;
              };
              return {
                recordedEventId: allocation.recorded_event_id,
                amountPence: allocation.amount_pence,
              };
            }),
            now,
          ),
        };
      } catch (error) {
        return mapDashboardFailure(error);
      }
    },
  };
}
