import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const tablesPath = resolve(
  __dirname,
  "../../../supabase/migrations/20261222193000_create_recorded_events.sql",
);
const rlsPath = resolve(
  __dirname,
  "../../../supabase/migrations/20261222193100_recorded_events_rls.sql",
);

describe("recorded events migrations", () => {
  const tables = readFileSync(tablesPath, "utf8");
  const rls = readFileSync(rlsPath, "utf8");

  it("stores the richer snapshot as integer pence", () => {
    expect(tables).toContain("create table public.recorded_events");
    expect(tables).toContain("confirmed_amount_pence integer not null");
    expect(tables).toContain("comparison_inputs jsonb not null");
    expect(tables).toContain("unique (user_id, submission_key)");
    expect(tables).toContain(
      "user_id uuid not null references auth.users (id) on delete cascade",
    );
  });

  it("enables owner-only RLS and denies anonymous access", () => {
    expect(rls).toContain(
      "alter table public.recorded_events enable row level security",
    );
    expect(rls).toContain(
      "revoke all on table public.recorded_events from anon, authenticated, public",
    );
    expect(rls).toContain("create policy recorded_events_select_own");
    expect(rls).toContain("using (user_id = auth.uid())");
    expect(rls).not.toContain("to anon");
  });
});
