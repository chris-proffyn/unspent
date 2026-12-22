"use client";

import type { AdminAuditEvent } from "@unspent/data";
import { useEffect, useState } from "react";
import { createWebDataAccess } from "../../../lib/webDataAccess";

export default function AdminAuditPage() {
  const [events, setEvents] = useState<AdminAuditEvent[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const dataAccess = createWebDataAccess();
      const session = await dataAccess.auth.getSession();
      if (!session.ok || !session.data) {
        return;
      }
      const result = await dataAccess.admin.listAuditEvents(session.data.user.id);
      if (cancelled) {
        return;
      }
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setEvents(result.data);
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section>
      <h1 className="text-2xl font-semibold">Audit</h1>
      <p className="mt-2 leading-7">
        Recent administrator actions, including who changed what and when.
      </p>
      {error ? (
        <p role="alert" className="mt-4">
          {error}
        </p>
      ) : null}
      <ul className="mt-6 flex flex-col gap-3">
        {events.map((event) => (
          <li key={event.id} className="rounded border bg-white p-4">
            <p className="font-medium">{event.summary}</p>
            <p className="text-sm">
              {event.action} · {event.actorId} · {event.createdAt}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
