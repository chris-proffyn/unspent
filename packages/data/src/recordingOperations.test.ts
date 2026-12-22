import type { SupabaseClient } from "@supabase/supabase-js";
import { createRecordingOperations, type RecordEventInput } from "./recording";

const savedRow = {
  id: "event-1",
  user_id: "user-1",
  submission_key: "submit-1",
  item_key: "catalogue:Sn-001",
  item_code: "Sn-001",
  display_name: "KitKat 4 Finger",
  category_key: "snacks-and-treats",
  event_kind: "avoided_purchase",
  quantity: 1,
  currency: "GBP",
  calculation_method: "avoided_purchase",
  provenance: "source_default",
  expected_spend_pence: 129,
  actual_spend_pence: 0,
  confirmed_amount_pence: 129,
  comparison_inputs: { streetPricePence: 129 },
  benefit_basis: "avoided",
  comparable_quantity_confirmed: false,
  event_date: "2026-12-22",
  included_in_account_transfer: false,
  created_at: "2026-12-22T10:00:00.000Z",
  updated_at: "2026-12-22T10:00:00.000Z",
};

const baseInput: RecordEventInput = {
  submissionKey: "submit-1",
  itemKey: "catalogue:Sn-001",
  itemCode: "Sn-001",
  displayName: "KitKat 4 Finger",
  categoryKey: "snacks-and-treats",
  eventKind: "avoided_purchase",
  quantity: 1,
  provenance: "source_default",
  expectedSpendPence: 129,
  actualSpendPence: 0,
  comparisonInputs: { streetPricePence: 129 },
  benefitBasis: "avoided",
  comparableQuantityConfirmed: false,
  equivalentUnits: 4,
  eventDate: "2026-12-22",
  confirmRepeat: false,
};

function createClientMock(handlers: {
  maybeSingle?: jest.Mock;
  selectResult?: { data: unknown; error: unknown };
  insertSingle?: jest.Mock;
  updateSingle?: jest.Mock;
  deleteResult?: { error: unknown };
}) {
  const maybeSingle = handlers.maybeSingle ?? jest.fn();
  const insertSingle = handlers.insertSingle ?? jest.fn();
  const updateSingle = handlers.updateSingle ?? jest.fn();
  const deleteEq = jest.fn(() => ({
    eq: jest.fn().mockResolvedValue(handlers.deleteResult ?? { error: null }),
  }));

  const from = jest.fn(() => ({
    select: jest.fn(() => {
      const chain: Record<string, unknown> = {};
      const eq = jest.fn(() => chain);
      chain.eq = eq;
      chain.order = jest.fn(() => chain);
      chain.maybeSingle = maybeSingle;
      chain.then = (
        resolve: (value: { data: unknown; error: unknown }) => unknown,
      ) =>
        Promise.resolve(
          handlers.selectResult ?? { data: [], error: null },
        ).then(resolve);
      return chain;
    }),
    insert: jest.fn(() => ({
      select: jest.fn(() => ({
        single: insertSingle,
      })),
    })),
    update: jest.fn(() => ({
      eq: jest.fn(() => ({
        eq: jest.fn(() => ({
          select: jest.fn(() => ({
            single: updateSingle,
          })),
        })),
      })),
    })),
    delete: jest.fn(() => ({
      eq: deleteEq,
    })),
  }));

  return {
    client: { from } as unknown as SupabaseClient,
    from,
    maybeSingle,
    insertSingle,
    updateSingle,
  };
}

describe("createRecordingOperations", () => {
  it("rejects recording without a signed-in user", async () => {
    const mock = createClientMock({});
    const recording = createRecordingOperations(mock.client);

    await expect(recording.recordEvent("", baseInput)).resolves.toEqual({
      ok: false,
      message: "Sign in to record an unspent amount.",
    });
    expect(mock.from).not.toHaveBeenCalled();
  });

  it("keeps the first confirmed recording when the same submission is retried", async () => {
    const mock = createClientMock({
      maybeSingle: jest.fn().mockResolvedValue({ data: savedRow, error: null }),
    });
    const recording = createRecordingOperations(mock.client);

    await expect(recording.recordEvent("user-1", baseInput)).resolves.toEqual({
      ok: true,
      data: expect.objectContaining({
        id: "event-1",
        confirmedAmountPence: 129,
        submissionKey: "submit-1",
      }),
    });
    expect(mock.insertSingle).not.toHaveBeenCalled();
  });

  it("asks the user to confirm a repeat recording of the same item", async () => {
    const maybeSingle = jest
      .fn()
      .mockResolvedValueOnce({ data: null, error: null });
    const mock = createClientMock({
      maybeSingle,
      selectResult: { data: [{ benefit_basis: "avoided" }], error: null },
    });
    const recording = createRecordingOperations(mock.client);

    await expect(recording.recordEvent("user-1", baseInput)).resolves.toEqual({
      ok: false,
      message:
        "You have already recorded this item. Confirm if you want to record it again.",
    });
  });

  it("blocks update when the event is included in an account transfer", async () => {
    const mock = createClientMock({
      maybeSingle: jest.fn().mockResolvedValue({
        data: { ...savedRow, included_in_account_transfer: true },
        error: null,
      }),
    });
    const recording = createRecordingOperations(mock.client);

    await expect(
      recording.updateEvent("user-1", "event-1", {
        itemKey: baseInput.itemKey,
        itemCode: baseInput.itemCode,
        displayName: baseInput.displayName,
        categoryKey: baseInput.categoryKey,
        eventKind: baseInput.eventKind,
        quantity: baseInput.quantity,
        provenance: baseInput.provenance,
        expectedSpendPence: 150,
        actualSpendPence: 0,
        comparisonInputs: baseInput.comparisonInputs,
        benefitBasis: baseInput.benefitBasis,
        comparableQuantityConfirmed: false,
        equivalentUnits: 4,
        eventDate: baseInput.eventDate,
      }),
    ).resolves.toEqual({
      ok: false,
      message:
        "This event is included in an account transfer, so it cannot be changed.",
    });
    expect(mock.updateSingle).not.toHaveBeenCalled();
  });
});
