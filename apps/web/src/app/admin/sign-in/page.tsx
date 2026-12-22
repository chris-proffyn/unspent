"use client";

import { brandTokens } from "@unspent/ui";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createWebDataAccess } from "../../../lib/webDataAccess";

export default function AdminSignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const dataAccess = createWebDataAccess();
      const signedIn = await dataAccess.auth.signIn({ email, password });
      if (!signedIn.ok) {
        setError(signedIn.message);
        return;
      }

      const admin = await dataAccess.admin.isAdministrator(signedIn.data.user.id);
      if (!admin.ok || !admin.data) {
        await dataAccess.auth.signOut();
        setError("Administrator access is required.");
        return;
      }

      router.replace("/admin");
    } catch {
      setError("Sign-in could not be completed. Try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main
      className="mx-auto flex min-h-full max-w-md flex-col justify-center px-6 py-16"
      style={{ color: brandTokens.dark }}
    >
      <h1 className="text-3xl font-semibold">Unspent admin</h1>
      <p className="mt-3 text-base leading-7">
        Sign in with your administrator account. This portal does not hold money.
      </p>
      <form className="mt-8 flex flex-col gap-4" onSubmit={(event) => void onSubmit(event)}>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Email
          <input
            className="min-h-11 rounded border px-3"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Password
          <input
            className="min-h-11 rounded border px-3"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        {error ? (
          <p role="alert" className="text-sm">
            {error}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={saving}
          className="min-h-11 rounded px-4 font-medium"
          style={{ backgroundColor: brandTokens.primary, color: brandTokens.white }}
        >
          {saving ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
