import { getAccountDeletionError } from "./accountDeletion";

describe("getAccountDeletionError", () => {
  it("requires confirmation before deletion", () => {
    expect(
      getAccountDeletionError({
        confirmed: false,
        typedConfirmation: "confirm",
      }),
    ).toBe("Confirm that you want to delete your account, then try again.");
  });

  it("requires the user to type confirm", () => {
    expect(
      getAccountDeletionError({
        confirmed: true,
        typedConfirmation: "Confirm",
      }),
    ).toBe("Type confirm to delete your account.");
  });

  it("allows deletion after confirm and typing confirm", () => {
    expect(
      getAccountDeletionError({
        confirmed: true,
        typedConfirmation: "confirm",
      }),
    ).toBeNull();
  });
});