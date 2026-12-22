export type SignUpEligibilityInput = {
  acceptedPrivacyOrTerms: boolean;
  declaredAdult: boolean;
};

export function getSignUpEligibilityError(
  input: SignUpEligibilityInput,
): string | null {
  if (!input.acceptedPrivacyOrTerms) {
    return "Accept the privacy notice or terms before creating an account.";
  }

  if (!input.declaredAdult) {
    return "Confirm that you are 18 or over before creating an account.";
  }

  return null;
}
