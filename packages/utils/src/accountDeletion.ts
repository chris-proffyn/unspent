export function getAccountDeletionError(input: {
  confirmed: boolean;
  typedConfirmation: string;
}): string | null {
  if (!input.confirmed) {
    return "Confirm that you want to delete your account, then try again.";
  }

  if (input.typedConfirmation !== "confirm") {
    return "Type confirm to delete your account.";
  }

  return null;
}
