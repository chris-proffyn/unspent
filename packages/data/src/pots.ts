import type { SupabaseClient } from "@supabase/supabase-js";
import type { AuthResult } from "./auth";

export type PotStatus = "active" | "archived";

export type Pot = {
  id: string;
  userId: string;
  name: string;
  targetAmountPence: number | null;
  targetDate: string | null;
  status: PotStatus;
  allocatedPence: number;
  createdAt: string;
  updatedAt: string;
};

export type PotAllocation = {
  id: string;
  userId: string;
  potId: string;
  recordedEventId: string;
  amountPence: number;
  createdAt: string;
  updatedAt: string;
};

export type CreatePotInput = {
  name: string;
  targetAmountPence: number | null;
  targetDate: string | null;
};

export type AllocationInput = {
  potId: string;
  amountPence: number;
};

export type AllocationReduction = {
  allocationId: string;
  amountPence: number;
};

const POT_COLUMNS =
  "id, user_id, name, target_amount_pence, target_date, status, created_at, updated_at";
const ALLOCATION_COLUMNS =
  "id, user_id, pot_id, recorded_event_id, amount_pence, created_at, updated_at";

type PotRow = {
  id: string;
  user_id: string;
  name: string;
  target_amount_pence: number | null;
  target_date: string | null;
  status: string;
  created_at: string;
  updated_at: string;
};

type AllocationRow = {
  id: string;
  user_id: string;
  pot_id: string;
  recorded_event_id: string;
  amount_pence: number;
  created_at: string;
  updated_at: string;
};

export function allocatedTotal(allocations: { amountPence: number }[]): number {
  return allocations.reduce((sum, item) => sum + item.amountPence, 0);
}

export function unallocatedAmount(
  eventAmountPence: number,
  allocations: { amountPence: number }[],
): number {
  return eventAmountPence - allocatedTotal(allocations);
}

export function validateAllocationAmount(amountPence: number): AuthResult<number> {
  if (!Number.isInteger(amountPence) || amountPence <= 0) {
    return {
      ok: false,
      message: "Enter an allocation in whole pence greater than zero.",
    };
  }

  return { ok: true, data: amountPence };
}

export function allocationsExceedEvent(
  eventAmountPence: number,
  allocations: { amountPence: number }[],
): boolean {
  return allocatedTotal(allocations) > eventAmountPence;
}

function requireSignedIn(userId: string): AuthResult<string> {
  if (!userId.trim()) {
    return {
      ok: false,
      message: "Sign in to use your pots.",
    };
  }

  return { ok: true, data: userId };
}

function mapPotFailure(
  error: unknown,
  kind: "load" | "save",
): AuthResult<never> {
  const fallback =
    kind === "save"
      ? "Your pot change could not be saved. Check your connection and try again."
      : "Your pots could not be loaded. Check your connection and try again.";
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

function toAllocation(row: AllocationRow): PotAllocation {
  return {
    id: row.id,
    userId: row.user_id,
    potId: row.pot_id,
    recordedEventId: row.recorded_event_id,
    amountPence: row.amount_pence,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toPot(row: PotRow, allocatedPence: number): Pot {
  return {
    id: row.id,
    userId: row.user_id,
    name: row.name,
    targetAmountPence: row.target_amount_pence,
    targetDate: row.target_date,
    status: row.status === "archived" ? "archived" : "active",
    allocatedPence,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function validatePotInput(input: CreatePotInput): AuthResult<CreatePotInput> {
  const name = input.name.trim();
  if (!name) {
    return { ok: false, message: "Enter a name for this pot." };
  }
  if (
    input.targetAmountPence !== null &&
    (!Number.isInteger(input.targetAmountPence) || input.targetAmountPence <= 0)
  ) {
    return {
      ok: false,
      message: "Enter a target amount in whole pence, or leave it blank.",
    };
  }
  if (input.targetDate && !/^\d{4}-\d{2}-\d{2}$/.test(input.targetDate)) {
    return { ok: false, message: "Enter a target date as YYYY-MM-DD, or leave it blank." };
  }

  return {
    ok: true,
    data: {
      name,
      targetAmountPence: input.targetAmountPence,
      targetDate: input.targetDate,
    },
  };
}

export function createPotOperations(client: SupabaseClient) {
  async function listAllocationsForUser(userId: string) {
    return client
      .from("pot_allocations")
      .select(ALLOCATION_COLUMNS)
      .eq("user_id", userId);
  }

  return {
    async listPots(userId: string): Promise<AuthResult<Pot[]>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const pots = await client
          .from("pots")
          .select(POT_COLUMNS)
          .eq("user_id", signedIn.data)
          .order("created_at", { ascending: false });
        if (pots.error) {
          return mapPotFailure(pots.error, "load");
        }

        const allocations = await listAllocationsForUser(signedIn.data);
        if (allocations.error) {
          return mapPotFailure(allocations.error, "load");
        }

        const totals = new Map<string, number>();
        for (const row of allocations.data ?? []) {
          const allocation = row as AllocationRow;
          totals.set(
            allocation.pot_id,
            (totals.get(allocation.pot_id) ?? 0) + allocation.amount_pence,
          );
        }

        return {
          ok: true,
          data: (pots.data ?? []).map((row) =>
            toPot(row as PotRow, totals.get((row as PotRow).id) ?? 0),
          ),
        };
      } catch (error) {
        return mapPotFailure(error, "load");
      }
    },

    async createPot(
      userId: string,
      input: CreatePotInput,
    ): Promise<AuthResult<Pot>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }
      const validated = validatePotInput(input);
      if (!validated.ok) {
        return validated;
      }

      try {
        const result = await client
          .from("pots")
          .insert({
            user_id: signedIn.data,
            name: validated.data.name,
            target_amount_pence: validated.data.targetAmountPence,
            target_date: validated.data.targetDate,
            status: "active",
          })
          .select(POT_COLUMNS)
          .single();

        if (result.error || !result.data) {
          return mapPotFailure(
            result.error ?? new Error("Unable to create this pot."),
            "save",
          );
        }

        return { ok: true, data: toPot(result.data as PotRow, 0) };
      } catch (error) {
        return mapPotFailure(error, "save");
      }
    },

    async updatePot(
      userId: string,
      potId: string,
      input: CreatePotInput,
    ): Promise<AuthResult<Pot>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }
      const validated = validatePotInput(input);
      if (!validated.ok) {
        return validated;
      }

      try {
        const result = await client
          .from("pots")
          .update({
            name: validated.data.name,
            target_amount_pence: validated.data.targetAmountPence,
            target_date: validated.data.targetDate,
          })
          .eq("user_id", signedIn.data)
          .eq("id", potId)
          .select(POT_COLUMNS)
          .single();

        if (result.error || !result.data) {
          return mapPotFailure(
            result.error ?? new Error("Unable to update this pot."),
            "save",
          );
        }

        const listed = await this.listPots(signedIn.data);
        if (!listed.ok) {
          return listed;
        }
        const pot = listed.data.find((item) => item.id === potId);
        return pot
          ? { ok: true, data: pot }
          : { ok: false, message: "That pot could not be found." };
      } catch (error) {
        return mapPotFailure(error, "save");
      }
    },

    async archivePot(userId: string, potId: string): Promise<AuthResult<Pot>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const result = await client
          .from("pots")
          .update({ status: "archived" })
          .eq("user_id", signedIn.data)
          .eq("id", potId)
          .select(POT_COLUMNS)
          .single();

        if (result.error || !result.data) {
          return mapPotFailure(
            result.error ?? new Error("Unable to archive this pot."),
            "save",
          );
        }

        const listed = await this.listPots(signedIn.data);
        if (!listed.ok) {
          return listed;
        }
        const pot = listed.data.find((item) => item.id === potId);
        return pot
          ? { ok: true, data: pot }
          : { ok: false, message: "That pot could not be found." };
      } catch (error) {
        return mapPotFailure(error, "save");
      }
    },

    async listEventAllocations(
      userId: string,
      eventId: string,
    ): Promise<AuthResult<PotAllocation[]>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const result = await client
          .from("pot_allocations")
          .select(ALLOCATION_COLUMNS)
          .eq("user_id", signedIn.data)
          .eq("recorded_event_id", eventId);

        if (result.error) {
          return mapPotFailure(result.error, "load");
        }

        return {
          ok: true,
          data: (result.data ?? []).map((row) => toAllocation(row as AllocationRow)),
        };
      } catch (error) {
        return mapPotFailure(error, "load");
      }
    },

    async allocateToPots(
      userId: string,
      eventId: string,
      allocations: AllocationInput[],
    ): Promise<AuthResult<PotAllocation[]>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      if (allocations.length === 0) {
        return { ok: false, message: "Choose at least one pot and amount." };
      }

      for (const allocation of allocations) {
        const amount = validateAllocationAmount(allocation.amountPence);
        if (!amount.ok) {
          return amount;
        }
      }

      try {
        const event = await client
          .from("recorded_events")
          .select("id, confirmed_amount_pence")
          .eq("user_id", signedIn.data)
          .eq("id", eventId)
          .maybeSingle();
        if (event.error) {
          return mapPotFailure(event.error, "save");
        }
        if (!event.data) {
          return { ok: false, message: "That recorded amount could not be found." };
        }

        const existing = await this.listEventAllocations(signedIn.data, eventId);
        if (!existing.ok) {
          return existing;
        }

        const pots = await client
          .from("pots")
          .select("id, status")
          .eq("user_id", signedIn.data)
          .in(
            "id",
            allocations.map((item) => item.potId),
          );
        if (pots.error) {
          return mapPotFailure(pots.error, "save");
        }

        const potRows = (pots.data ?? []) as { id: string; status: string }[];
        if (potRows.length !== new Set(allocations.map((item) => item.potId)).size) {
          return { ok: false, message: "Choose one of your pots, then try again." };
        }
        if (potRows.some((pot) => pot.status === "archived")) {
          return {
            ok: false,
            message: "An archived pot cannot receive new allocations.",
          };
        }

        const next = [...existing.data];
        for (const allocation of allocations) {
          const current = next.find((item) => item.potId === allocation.potId);
          if (current) {
            current.amountPence += allocation.amountPence;
          } else {
            next.push({
              id: "pending",
              userId: signedIn.data,
              potId: allocation.potId,
              recordedEventId: eventId,
              amountPence: allocation.amountPence,
              createdAt: "",
              updatedAt: "",
            });
          }
        }

        const eventAmount = (event.data as { confirmed_amount_pence: number })
          .confirmed_amount_pence;
        if (allocationsExceedEvent(eventAmount, next)) {
          return {
            ok: false,
            message:
              "Allocations cannot be more than the recorded amount. Reduce the allocation and try again.",
          };
        }

        for (const allocation of allocations) {
          const current = existing.data.find(
            (item) => item.potId === allocation.potId,
          );
          const saved = current
            ? await client
                .from("pot_allocations")
                .update({
                  amount_pence: current.amountPence + allocation.amountPence,
                })
                .eq("user_id", signedIn.data)
                .eq("id", current.id)
            : await client.from("pot_allocations").insert({
                user_id: signedIn.data,
                pot_id: allocation.potId,
                recorded_event_id: eventId,
                amount_pence: allocation.amountPence,
              });

          if (saved.error) {
            return mapPotFailure(saved.error, "save");
          }
        }

        return this.listEventAllocations(signedIn.data, eventId);
      } catch (error) {
        return mapPotFailure(error, "save");
      }
    },

    async moveAllocation(
      userId: string,
      allocationId: string,
      targetPotId: string,
    ): Promise<AuthResult<PotAllocation[]>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const current = await client
          .from("pot_allocations")
          .select(ALLOCATION_COLUMNS)
          .eq("user_id", signedIn.data)
          .eq("id", allocationId)
          .maybeSingle();
        if (current.error) {
          return mapPotFailure(current.error, "save");
        }
        if (!current.data) {
          return { ok: false, message: "That allocation could not be found." };
        }

        const allocation = toAllocation(current.data as AllocationRow);
        const target = await client
          .from("pots")
          .select("id, status")
          .eq("user_id", signedIn.data)
          .eq("id", targetPotId)
          .maybeSingle();
        if (target.error) {
          return mapPotFailure(target.error, "save");
        }
        if (!target.data) {
          return { ok: false, message: "Choose one of your pots, then try again." };
        }
        if ((target.data as { status: string }).status === "archived") {
          return {
            ok: false,
            message: "An archived pot cannot receive new allocations.",
          };
        }

        const existingTarget = await client
          .from("pot_allocations")
          .select(ALLOCATION_COLUMNS)
          .eq("user_id", signedIn.data)
          .eq("recorded_event_id", allocation.recordedEventId)
          .eq("pot_id", targetPotId)
          .maybeSingle();
        if (existingTarget.error) {
          return mapPotFailure(existingTarget.error, "save");
        }

        if (existingTarget.data) {
          const targetAllocation = toAllocation(
            existingTarget.data as AllocationRow,
          );
          const updated = await client
            .from("pot_allocations")
            .update({
              amount_pence: targetAllocation.amountPence + allocation.amountPence,
            })
            .eq("user_id", signedIn.data)
            .eq("id", targetAllocation.id);
          if (updated.error) {
            return mapPotFailure(updated.error, "save");
          }
          const deleted = await client
            .from("pot_allocations")
            .delete()
            .eq("user_id", signedIn.data)
            .eq("id", allocation.id);
          if (deleted.error) {
            return mapPotFailure(deleted.error, "save");
          }
        } else {
          const moved = await client
            .from("pot_allocations")
            .update({ pot_id: targetPotId })
            .eq("user_id", signedIn.data)
            .eq("id", allocation.id);
          if (moved.error) {
            return mapPotFailure(moved.error, "save");
          }
        }

        return this.listEventAllocations(
          signedIn.data,
          allocation.recordedEventId,
        );
      } catch (error) {
        return mapPotFailure(error, "save");
      }
    },

    async reconcileAllocationsAfterAmountChange(
      userId: string,
      eventId: string,
      newAmountPence: number,
      reductions: AllocationReduction[] = [],
    ): Promise<AuthResult<PotAllocation[]>> {
      const signedIn = requireSignedIn(userId);
      if (!signedIn.ok) {
        return signedIn;
      }

      try {
        const existing = await this.listEventAllocations(signedIn.data, eventId);
        if (!existing.ok) {
          return existing;
        }

        const currentTotal = allocatedTotal(existing.data);
        if (currentTotal <= newAmountPence) {
          return existing;
        }

        if (existing.data.length === 1) {
          const only = existing.data[0];
          if (newAmountPence <= 0) {
            const deleted = await client
              .from("pot_allocations")
              .delete()
              .eq("user_id", signedIn.data)
              .eq("id", only.id);
            if (deleted.error) {
              return mapPotFailure(deleted.error, "save");
            }
          } else {
            const updated = await client
              .from("pot_allocations")
              .update({ amount_pence: newAmountPence })
              .eq("user_id", signedIn.data)
              .eq("id", only.id);
            if (updated.error) {
              return mapPotFailure(updated.error, "save");
            }
          }
          return this.listEventAllocations(signedIn.data, eventId);
        }

        if (reductions.length === 0) {
          return {
            ok: false,
            message:
              "This recorded amount is now less than the allocated total. Choose which pot allocations to reduce.",
          };
        }

        const next = existing.data.map((allocation) => {
          const reduction = reductions.find(
            (item) => item.allocationId === allocation.id,
          );
          return {
            ...allocation,
            amountPence: reduction ? reduction.amountPence : allocation.amountPence,
          };
        });

        if (
          next.some(
            (item) =>
              !Number.isInteger(item.amountPence) || item.amountPence < 0,
          )
        ) {
          return {
            ok: false,
            message: "Enter reduced allocations in whole pence.",
          };
        }
        if (allocatedTotal(next) > newAmountPence) {
          return {
            ok: false,
            message:
              "Allocations cannot be more than the recorded amount. Reduce the allocation and try again.",
          };
        }

        for (const allocation of next) {
          if (allocation.amountPence === 0) {
            const deleted = await client
              .from("pot_allocations")
              .delete()
              .eq("user_id", signedIn.data)
              .eq("id", allocation.id);
            if (deleted.error) {
              return mapPotFailure(deleted.error, "save");
            }
          } else {
            const updated = await client
              .from("pot_allocations")
              .update({ amount_pence: allocation.amountPence })
              .eq("user_id", signedIn.data)
              .eq("id", allocation.id);
            if (updated.error) {
              return mapPotFailure(updated.error, "save");
            }
          }
        }

        return this.listEventAllocations(signedIn.data, eventId);
      } catch (error) {
        return mapPotFailure(error, "save");
      }
    },
  };
}
