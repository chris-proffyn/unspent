import {
  allocatedTotal,
  allocationsExceedEvent,
  unallocatedAmount,
  validateAllocationAmount,
} from "./pots";
import { createPotOperations } from "./pots";
import type { SupabaseClient } from "@supabase/supabase-js";

describe("pot helpers", () => {
  it("keeps allocated and unallocated amounts distinct", () => {
    const allocations = [{ amountPence: 80 }, { amountPence: 20 }];

    expect(allocatedTotal(allocations)).toBe(100);
    expect(unallocatedAmount(150, allocations)).toBe(50);
    expect(allocationsExceedEvent(90, allocations)).toBe(true);
  });

  it("rejects an allocation that is not a positive integer pence amount", () => {
    expect(validateAllocationAmount(0)).toEqual({
      ok: false,
      message: "Enter an allocation in whole pence greater than zero.",
    });
    expect(validateAllocationAmount(12.5)).toEqual({
      ok: false,
      message: "Enter an allocation in whole pence greater than zero.",
    });
    expect(validateAllocationAmount(125)).toEqual({ ok: true, data: 125 });
  });
});

describe("createPotOperations", () => {
  it("rejects pot access without a signed-in user", async () => {
    const from = jest.fn();
    const pots = createPotOperations({ from } as unknown as SupabaseClient);

    await expect(pots.listPots("")).resolves.toEqual({
      ok: false,
      message: "Sign in to use your pots.",
    });
    await expect(
      pots.createPot("", {
        name: "Holiday",
        targetAmountPence: null,
        targetDate: null,
      }),
    ).resolves.toEqual({
      ok: false,
      message: "Sign in to use your pots.",
    });
    expect(from).not.toHaveBeenCalled();
  });

  it("rejects a pot without a name", async () => {
    const from = jest.fn();
    const pots = createPotOperations({ from } as unknown as SupabaseClient);

    await expect(
      pots.createPot("user-1", {
        name: "  ",
        targetAmountPence: null,
        targetDate: null,
      }),
    ).resolves.toEqual({
      ok: false,
      message: "Enter a name for this pot.",
    });
    expect(from).not.toHaveBeenCalled();
  });
});
