import type { AuthFailure } from "./auth";

const CATALOGUE_LOAD_FAILURE =
  "Your catalogue could not be loaded. Check your connection and try again.";
const CATALOGUE_SAVE_FAILURE =
  "Your catalogue change could not be saved. Check your connection and try again.";

function readErrorMessage(error: unknown): string | null {
  if (error instanceof Error) {
    return error.message.trim() || null;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message.trim() || null;
  }

  return null;
}

function containsSecret(value: string): boolean {
  const lowered = value.toLowerCase();
  return lowered.includes("service_role") || lowered.includes("eyj");
}

export function mapCatalogueFailure(
  error: unknown,
  kind: "load" | "save" = "load",
): AuthFailure {
  const fallback =
    kind === "save" ? CATALOGUE_SAVE_FAILURE : CATALOGUE_LOAD_FAILURE;
  const message = readErrorMessage(error);

  if (!message || containsSecret(message)) {
    return { ok: false, message: fallback };
  }

  if (
    message.toLowerCase().includes("network") ||
    message.toLowerCase().includes("fetch")
  ) {
    return { ok: false, message: fallback };
  }

  return { ok: false, message: fallback };
}
