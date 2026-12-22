export function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export {
  getSignUpEligibilityError,
  type SignUpEligibilityInput,
} from "./signUpEligibility";
export { getAccountDeletionError } from "./accountDeletion";
