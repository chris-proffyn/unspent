import type { Session, SupabaseClient, User } from "@supabase/supabase-js";

export type AuthUser = {
  id: string;
  email: string | null;
  emailConfirmed: boolean;
};

export type AuthSession = {
  user: AuthUser;
};

export type AuthSuccess<T> = {
  ok: true;
  data: T;
};

export type AuthFailure = {
  ok: false;
  message: string;
};

export type AuthResult<T> = AuthSuccess<T> | AuthFailure;

export type SignUpInput = {
  email: string;
  password: string;
};

export type SignInInput = {
  email: string;
  password: string;
};

export type PasswordResetInput = {
  email: string;
};

export type UpdatePasswordInput = {
  password: string;
};

const GENERIC_AUTH_FAILURE =
  "Authentication failed. Check your details and try again.";
const NETWORK_AUTH_FAILURE =
  "Unable to reach the authentication service. Check your connection and try again.";

function toAuthUser(user: User): AuthUser {
  return {
    id: user.id,
    email: user.email ?? null,
    emailConfirmed: Boolean(user.email_confirmed_at),
  };
}

function isExpired(session: Session): boolean {
  if (!session.expires_at) {
    return false;
  }

  return session.expires_at * 1000 <= Date.now();
}

function toAuthSession(session: Session | null): AuthSession | null {
  if (!session?.user || isExpired(session)) {
    return null;
  }

  return { user: toAuthUser(session.user) };
}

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

function containsSecret(value: string, secrets: string[]): boolean {
  const lowered = value.toLowerCase();
  if (lowered.includes("service_role") || lowered.includes("eyj")) {
    return true;
  }

  return secrets.some((secret) => secret.length > 0 && value.includes(secret));
}

export function mapAuthFailure(
  error: unknown,
  secrets: string[] = [],
): AuthFailure {
  const message = readErrorMessage(error);
  if (!message || containsSecret(message, secrets)) {
    return { ok: false, message: GENERIC_AUTH_FAILURE };
  }

  if (
    message.toLowerCase().includes("network") ||
    message.toLowerCase().includes("fetch")
  ) {
    return { ok: false, message: NETWORK_AUTH_FAILURE };
  }

  return { ok: false, message };
}

async function rejectDisabledAccount(
  client: SupabaseClient,
  userId: string,
): Promise<AuthFailure | null> {
  const profile = await client
    .from("profiles")
    .select("disabled_at")
    .eq("id", userId)
    .maybeSingle();

  if (profile.error) {
    await client.auth.signOut();
    return {
      ok: false,
      message: "Unable to check this account. Try again.",
    };
  }

  if (profile.data?.disabled_at) {
    await client.auth.signOut();
    return {
      ok: false,
      message: "This account is disabled. Contact support if you need help.",
    };
  }

  return null;
}

function requireEmailAndPassword(email: string, password: string): AuthFailure | null {
  if (!email.trim() || !password) {
    return {
      ok: false,
      message: "Enter your email address and password, then try again.",
    };
  }

  return null;
}

export function createAuthOperations(client: SupabaseClient) {
  return {
    async signUp(input: SignUpInput): Promise<AuthResult<AuthSession | null>> {
      const validationError = requireEmailAndPassword(input.email, input.password);
      if (validationError) {
        return validationError;
      }

      try {
        const { data, error } = await client.auth.signUp({
          email: input.email.trim(),
          password: input.password,
        });

        if (error) {
          return mapAuthFailure(error, [input.password]);
        }

        return { ok: true, data: toAuthSession(data.session) };
      } catch (error) {
        return mapAuthFailure(error, [input.password]);
      }
    },

    async signIn(input: SignInInput): Promise<AuthResult<AuthSession>> {
      const validationError = requireEmailAndPassword(input.email, input.password);
      if (validationError) {
        return validationError;
      }

      try {
        const { data, error } = await client.auth.signInWithPassword({
          email: input.email.trim(),
          password: input.password,
        });

        if (error) {
          return mapAuthFailure(error, [input.password]);
        }

        const session = toAuthSession(data.session);
        if (!session) {
          return {
            ok: false,
            message: "Sign-in did not create a session. Try again.",
          };
        }

        const disabled = await rejectDisabledAccount(client, session.user.id);
        if (disabled) {
          return disabled;
        }

        return { ok: true, data: session };
      } catch (error) {
        return mapAuthFailure(error, [input.password]);
      }
    },

    async signOut(): Promise<AuthResult<null>> {
      try {
        const { error } = await client.auth.signOut();
        if (error) {
          return mapAuthFailure(error);
        }

        return { ok: true, data: null };
      } catch (error) {
        return mapAuthFailure(error);
      }
    },

    async getSession(): Promise<AuthResult<AuthSession | null>> {
      try {
        const { data, error } = await client.auth.getSession();
        if (error) {
          return mapAuthFailure(error);
        }

        const session = toAuthSession(data.session);
        if (!session) {
          return { ok: true, data: null };
        }

        const disabled = await rejectDisabledAccount(client, session.user.id);
        if (disabled) {
          return { ok: true, data: null };
        }

        return { ok: true, data: session };
      } catch (error) {
        return mapAuthFailure(error);
      }
    },

    async resendVerificationEmail(
      input: PasswordResetInput,
    ): Promise<AuthResult<null>> {
      if (!input.email.trim()) {
        return {
          ok: false,
          message: "Enter the email address for your account, then try again.",
        };
      }

      try {
        const { error } = await client.auth.resend({
          type: "signup",
          email: input.email.trim(),
        });
        if (error) {
          return mapAuthFailure(error);
        }

        return { ok: true, data: null };
      } catch (error) {
        return mapAuthFailure(error);
      }
    },

    async requestPasswordReset(
      input: PasswordResetInput,
    ): Promise<AuthResult<null>> {
      if (!input.email.trim()) {
        return {
          ok: false,
          message: "Enter the email address for your account, then try again.",
        };
      }

      try {
        const { error } = await client.auth.resetPasswordForEmail(
          input.email.trim(),
        );
        if (error) {
          return mapAuthFailure(error);
        }

        return { ok: true, data: null };
      } catch (error) {
        return mapAuthFailure(error);
      }
    },

    async deleteAccount(): Promise<AuthResult<null>> {
      try {
        const { error } = await client.functions.invoke("delete-account");
        if (error) {
          return mapAuthFailure(error);
        }

        const signOutResult = await client.auth.signOut();
        if (signOutResult.error) {
          return mapAuthFailure(signOutResult.error);
        }

        return { ok: true, data: null };
      } catch (error) {
        return mapAuthFailure(error);
      }
    },

    async updatePassword(
      input: UpdatePasswordInput,
    ): Promise<AuthResult<null>> {
      if (!input.password) {
        return {
          ok: false,
          message: "Enter a new password, then try again.",
        };
      }

      try {
        const { error } = await client.auth.updateUser({
          password: input.password,
        });
        if (error) {
          return mapAuthFailure(error, [input.password]);
        }

        return { ok: true, data: null };
      } catch (error) {
        return mapAuthFailure(error, [input.password]);
      }
    },
  };
}
