"use client";

import type { AdminAccount } from "@unspent/data";
import { useEffect, useState } from "react";
import { createWebDataAccess } from "../../../lib/webDataAccess";

export default function AdminUsersPage() {
  const [query, setQuery] = useState("");
  const [accounts, setAccounts] = useState<AdminAccount[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<{
    account: AdminAccount;
    action: "disable" | "enable" | "grant" | "revoke";
  } | null>(null);

  async function load(search = query) {
    const dataAccess = createWebDataAccess();
    const session = await dataAccess.auth.getSession();
    if (!session.ok || !session.data) {
      return;
    }
    const result = await dataAccess.admin.listAccounts(session.data.user.id, search);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setError(null);
    setAccounts(result.data);
  }

  useEffect(() => {
    let cancelled = false;

    async function loadAccounts() {
      const dataAccess = createWebDataAccess();
      const session = await dataAccess.auth.getSession();
      if (!session.ok || !session.data || cancelled) {
        return;
      }
      const result = await dataAccess.admin.listAccounts(session.data.user.id, "");
      if (cancelled) {
        return;
      }
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setError(null);
      setAccounts(result.data);
    }

    void loadAccounts();
    return () => {
      cancelled = true;
    };
  }, []);

  async function confirmPending() {
    if (!pending) {
      return;
    }
    const dataAccess = createWebDataAccess();
    const session = await dataAccess.auth.getSession();
    if (!session.ok || !session.data) {
      return;
    }

    const result =
      pending.action === "disable" || pending.action === "enable"
        ? await dataAccess.admin.setAccountDisabled(
            session.data.user.id,
            pending.account.id,
            pending.action === "disable",
          )
        : await dataAccess.admin.setAdministrator(
            session.data.user.id,
            pending.account.id,
            pending.action === "grant",
          );

    if (!result.ok) {
      setError(result.message);
      return;
    }

    setPending(null);
    await load();
  }

  return (
    <section>
      <h1 className="text-2xl font-semibold">Users</h1>
      <p className="mt-2 max-w-2xl leading-7">
        Search accounts, disable or enable access, and grant administrator
        access. This screen does not show recorded amounts, pots or questionnaire
        answers. Access cannot be restored if the account email is lost.
      </p>
      <form
        className="mt-6 flex flex-wrap gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          void load();
        }}
      >
        <label className="flex min-w-64 flex-1 flex-col gap-2 text-sm font-medium">
          Search by email or account ID
          <input
            className="min-h-11 rounded border px-3"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <button type="submit" className="min-h-11 self-end rounded border px-4">
          Search
        </button>
      </form>
      {error ? (
        <p role="alert" className="mt-4">
          {error}
        </p>
      ) : null}
      <ul className="mt-6 flex flex-col gap-3">
        {accounts.map((account) => (
          <li key={account.id} className="rounded border bg-white p-4">
            <p className="font-medium">{account.email ?? "Email unavailable"}</p>
            <p className="text-sm">{account.id}</p>
            <p className="text-sm">
              {account.disabledAt ? "Disabled" : "Active"}
              {account.isAdmin ? " · Administrator" : ""}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                className="min-h-11 rounded border px-3"
                onClick={() =>
                  setPending({
                    account,
                    action: account.disabledAt ? "enable" : "disable",
                  })
                }
              >
                {account.disabledAt ? "Enable account" : "Disable account"}
              </button>
              <button
                type="button"
                className="min-h-11 rounded border px-3"
                onClick={() =>
                  setPending({
                    account,
                    action: account.isAdmin ? "revoke" : "grant",
                  })
                }
              >
                {account.isAdmin ? "Revoke administrator" : "Grant administrator"}
              </button>
            </div>
          </li>
        ))}
      </ul>
      {pending ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 flex items-center justify-center bg-black/40 p-6"
        >
          <div className="max-w-md rounded bg-white p-6">
            <h2 className="text-lg font-semibold">Confirm this change</h2>
            <p className="mt-2 leading-7">
              {pending.action === "disable"
                ? "The user will not be able to sign in. Their data will be kept."
                : pending.action === "enable"
                  ? "The user will be able to sign in again."
                  : pending.action === "grant"
                    ? "This account will be able to use the admin portal."
                    : "This account will lose administrator access."}
            </p>
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                className="min-h-11 rounded border px-4"
                onClick={() => setPending(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="min-h-11 rounded border px-4"
                onClick={() => void confirmPending()}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
