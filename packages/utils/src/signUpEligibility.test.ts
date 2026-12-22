import { getSignUpEligibilityError } from "./signUpEligibility";

describe("getSignUpEligibilityError", () => {
  it("requires privacy or terms acceptance before account creation", () => {
    expect(
      getSignUpEligibilityError({
        acceptedPrivacyOrTerms: false,
        declaredAdult: true,
      }),
    ).toBe("Accept the privacy notice or terms before creating an account.");
  });

  it("requires an 18+ self-declaration before account creation", () => {
    expect(
      getSignUpEligibilityError({
        acceptedPrivacyOrTerms: true,
        declaredAdult: false,
      }),
    ).toBe("Confirm that you are 18 or over before creating an account.");
  });

  it("allows sign-up when both checks are confirmed", () => {
    expect(
      getSignUpEligibilityError({
        acceptedPrivacyOrTerms: true,
        declaredAdult: true,
      }),
    ).toBeNull();
  });
});
