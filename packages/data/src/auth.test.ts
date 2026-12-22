import type { Session, SupabaseClient, User } from "@supabase/supabase-js";
import { createAuthOperations, mapAuthFailure } from "./auth";

function createUser(overrides: Partial<User> = {}): User {
  return {
    id: "user-1",
    email: "alex@example.com",
    email_confirmed_at: "2026-12-22T00:00:00.000Z",
    app_metadata: {},
    user_metadata: {},
    aud: "authenticated",
    created_at: "2026-12-22T00:00:00.000Z",
    ...overrides,
  } as User;
}

function createSession(
  user: User = createUser(),
  expiresAt = Math.floor(Date.now() / 1000) + 3600,
): Session {
  return {
    access_token: "access-token",
    refresh_token: "refresh-token",
    expires_in: 3600,
    expires_at: expiresAt,
    token_type: "bearer",
    user,
  } as Session;
}

function createClientMock() {
  return {
    auth: {
      signUp: jest.fn(),
      signInWithPassword: jest.fn(),
      signOut: jest.fn(),
      getSession: jest.fn(),
      resetPasswordForEmail: jest.fn(),
      resend: jest.fn(),
      updateUser: jest.fn(),
    },
    functions: {
      invoke: jest.fn(),
    },
    from: jest.fn(() => ({
      select: jest.fn(() => ({
        eq: jest.fn(() => ({
          maybeSingle: jest.fn().mockResolvedValue({
            data: { disabled_at: null },
            error: null,
          }),
        })),
      })),
    })),
  } as unknown as SupabaseClient;
}

describe("createAuthOperations", () => {
  it("signs up with a trimmed email and returns no session until verification", async () => {
    const client = createClientMock();
    (client.auth.signUp as jest.Mock).mockResolvedValue({
      data: { user: createUser({ email_confirmed_at: undefined }), session: null },
      error: null,
    });

    const auth = createAuthOperations(client);
    await expect(
      auth.signUp({ email: "  alex@example.com  ", password: "secret-pass" }),
    ).resolves.toEqual({ ok: true, data: null });

    expect(client.auth.signUp).toHaveBeenCalledWith({
      email: "alex@example.com",
      password: "secret-pass",
    });
  });

  it("signs in and returns a session without exposing tokens", async () => {
    const client = createClientMock();
    (client.auth.signInWithPassword as jest.Mock).mockResolvedValue({
      data: { user: createUser(), session: createSession() },
      error: null,
    });

    const auth = createAuthOperations(client);
    const result = await auth.signIn({
      email: "alex@example.com",
      password: "secret-pass",
    });

    expect(result).toEqual({
      ok: true,
      data: {
        user: {
          id: "user-1",
          email: "alex@example.com",
          emailConfirmed: true,
        },
      },
    });
    expect(JSON.stringify(result)).not.toContain("access-token");
    expect(JSON.stringify(result)).not.toContain("secret-pass");
  });

  it("rejects sign-in when the account is disabled", async () => {
    const client = createClientMock();
    (client.auth.signInWithPassword as jest.Mock).mockResolvedValue({
      data: { user: createUser(), session: createSession() },
      error: null,
    });
    (client.auth.signOut as jest.Mock).mockResolvedValue({ error: null });
    (client.from as jest.Mock).mockReturnValue({
      select: jest.fn(() => ({
        eq: jest.fn(() => ({
          maybeSingle: jest.fn().mockResolvedValue({
            data: { disabled_at: "2026-12-22T00:00:00.000Z" },
            error: null,
          }),
        })),
      })),
    });

    const auth = createAuthOperations(client);
    await expect(
      auth.signIn({ email: "alex@example.com", password: "secret-pass" }),
    ).resolves.toEqual({
      ok: false,
      message: "This account is disabled. Contact support if you need help.",
    });
    expect(client.auth.signOut).toHaveBeenCalled();
  });

  it("treats a missing session as signed out", async () => {
    const client = createClientMock();
    (client.auth.getSession as jest.Mock).mockResolvedValue({
      data: { session: null },
      error: null,
    });

    const auth = createAuthOperations(client);
    await expect(auth.getSession()).resolves.toEqual({ ok: true, data: null });
  });

  it("treats an expired session as signed out", async () => {
    const client = createClientMock();
    (client.auth.getSession as jest.Mock).mockResolvedValue({
      data: { session: createSession(createUser(), 1) },
      error: null,
    });

    const auth = createAuthOperations(client);
    await expect(auth.getSession()).resolves.toEqual({ ok: true, data: null });
  });

  it("signs out successfully", async () => {
    const client = createClientMock();
    (client.auth.signOut as jest.Mock).mockResolvedValue({ error: null });

    const auth = createAuthOperations(client);
    await expect(auth.signOut()).resolves.toEqual({ ok: true, data: null });
  });

  it("requests a password reset for a trimmed email", async () => {
    const client = createClientMock();
    (client.auth.resetPasswordForEmail as jest.Mock).mockResolvedValue({
      data: {},
      error: null,
    });

    const auth = createAuthOperations(client);
    await expect(
      auth.requestPasswordReset({ email: "  alex@example.com  " }),
    ).resolves.toEqual({ ok: true, data: null });
    expect(client.auth.resetPasswordForEmail).toHaveBeenCalledWith(
      "alex@example.com",
    );
  });

  it("rejects empty sign-in fields without calling Supabase", async () => {
    const client = createClientMock();
    const auth = createAuthOperations(client);

    await expect(auth.signIn({ email: "", password: "" })).resolves.toEqual({
      ok: false,
      message: "Enter your email address and password, then try again.",
    });
    expect(client.auth.signInWithPassword).not.toHaveBeenCalled();
  });

  it("maps provider failures without leaking secrets", async () => {
    const client = createClientMock();
    (client.auth.signInWithPassword as jest.Mock).mockResolvedValue({
      data: { user: null, session: null },
      error: { message: "Invalid login credentials" },
    });

    const auth = createAuthOperations(client);
    await expect(
      auth.signIn({ email: "alex@example.com", password: "wrong" }),
    ).resolves.toEqual({
      ok: false,
      message: "Invalid login credentials",
    });
  });

  it("keeps password-policy messages that do not include the secret value", async () => {
    const client = createClientMock();
    (client.auth.signUp as jest.Mock).mockResolvedValue({
      data: { user: null, session: null },
      error: { message: "Password should be at least 6 characters." },
    });

    const auth = createAuthOperations(client);
    await expect(
      auth.signUp({ email: "alex@example.com", password: "short" }),
    ).resolves.toEqual({
      ok: false,
      message: "Password should be at least 6 characters.",
    });
  });

  it("hides provider messages that include the submitted password", async () => {
    const client = createClientMock();
    (client.auth.signInWithPassword as jest.Mock).mockResolvedValue({
      data: { user: null, session: null },
      error: { message: "Rejected password secret-pass" },
    });

    const auth = createAuthOperations(client);
    await expect(
      auth.signIn({ email: "alex@example.com", password: "secret-pass" }),
    ).resolves.toEqual({
      ok: false,
      message: "Authentication failed. Check your details and try again.",
    });
  });

  it("maps a thrown network error during sign-in", async () => {
    const client = createClientMock();
    (client.auth.signInWithPassword as jest.Mock).mockRejectedValue(
      new Error("Failed to fetch"),
    );

    const auth = createAuthOperations(client);
    await expect(
      auth.signIn({ email: "alex@example.com", password: "secret-pass" }),
    ).resolves.toEqual({
      ok: false,
      message:
        "Unable to reach the authentication service. Check your connection and try again.",
    });
  });

  it("resends a verification email for a trimmed address", async () => {
    const client = createClientMock();
    (client.auth.resend as jest.Mock).mockResolvedValue({
      data: {},
      error: null,
    });

    const auth = createAuthOperations(client);
    await expect(
      auth.resendVerificationEmail({ email: "  alex@example.com  " }),
    ).resolves.toEqual({ ok: true, data: null });
    expect(client.auth.resend).toHaveBeenCalledWith({
      type: "signup",
      email: "alex@example.com",
    });
  });

  it("deletes the account through the server function and signs out", async () => {
    const client = createClientMock();
    (client.functions.invoke as jest.Mock).mockResolvedValue({
      data: { ok: true },
      error: null,
    });
    (client.auth.signOut as jest.Mock).mockResolvedValue({ error: null });

    const auth = createAuthOperations(client);
    await expect(auth.deleteAccount()).resolves.toEqual({
      ok: true,
      data: null,
    });
    expect(client.functions.invoke).toHaveBeenCalledWith("delete-account");
    expect(client.auth.signOut).toHaveBeenCalled();
  });

  it("updates the password for an in-app reset", async () => {
    const client = createClientMock();
    (client.auth.updateUser as jest.Mock).mockResolvedValue({
      data: { user: createUser() },
      error: null,
    });

    const auth = createAuthOperations(client);
    await expect(
      auth.updatePassword({ password: "new-secret" }),
    ).resolves.toEqual({ ok: true, data: null });
    expect(client.auth.updateUser).toHaveBeenCalledWith({
      password: "new-secret",
    });
  });
});

describe("mapAuthFailure", () => {
  it("hides messages that include a submitted secret", () => {
    expect(
      mapAuthFailure(new Error("Rejected password secret-pass"), ["secret-pass"]),
    ).toEqual({
      ok: false,
      message: "Authentication failed. Check your details and try again.",
    });
  });

  it("maps network failures to an actionable message", () => {
    expect(mapAuthFailure(new Error("Failed to fetch"))).toEqual({
      ok: false,
      message:
        "Unable to reach the authentication service. Check your connection and try again.",
    });
  });
});
