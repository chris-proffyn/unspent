"use client";

import type { AdminSystemCounts } from "@unspent/data";
import { useEffect, useState } from "react";
import { createWebDataAccess } from "../../lib/webDataAccess";

export default function AdminOverviewPage() {
  const [counts, setCounts] = useState<AdminSystemCounts | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const dataAccess = createWebDataAccess();
        const session = await dataAccess.auth.getSession();
        if (!session.ok || !session.data) {
          return;
        }
        const result = await dataAccess.admin.loadSystemCounts(session.data.user.id);
        if (cancelled) {
          return;
        }
        if (!result.ok) {
          setError(result.message);
          return;
        }
        setCounts(result.data);
      } catch {
        if (!cancelled) {
          setError("The admin counts could not be loaded. Try again.");
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section>
      <h1 className="text-2xl font-semibold">Overview</h1>
      <p className="mt-2 max-w-2xl leading-7">
        High-level counts for support. These figures are not a user dashboard and
        do not show recorded amounts.
      </p>
      {error ? (
        <p role="alert" className="mt-4">
          {error}
        </p>
      ) : null}
      {counts ? (
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <Count label="Registered accounts" value={counts.registeredAccounts} />
          <Count label="Disabled accounts" value={counts.disabledAccounts} />
          <Count
            label="Published catalogue items"
            value={counts.publishedCatalogueItems}
          />
          <Count
            label="Questionnaires in progress"
            value={counts.questionnaireInProgress}
          />
          <Count
            label="Questionnaires completed"
            value={counts.questionnaireCompleted}
          />
          <Count
            label="Questionnaires dismissed"
            value={counts.questionnaireDismissed}
          />
          <Count
            label="Admin actions in the last 7 days"
            value={counts.recentAdminActions}
          />
        </dl>
      ) : !error ? (
        <p className="mt-4">Loading counts…</p>
      ) : null}
    </section>
  );
}

function Count({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded border bg-white p-4">
      <dt className="text-sm">{label}</dt>
      <dd className="mt-2 text-2xl font-semibold">{value}</dd>
    </div>
  );
}
