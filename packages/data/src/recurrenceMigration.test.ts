import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const tablesPath = resolve(
  __dirname,
  "../../../supabase/migrations/20261222200000_create_recurring_opportunities.sql",
);
const rlsPath = resolve(
  __dirname,
  "../../../supabase/migrations/20261222200100_recurring_opportunities_rls.sql",
);

describe("recurrence migrations", () => {
  const tables = readFileSync(tablesPath, "utf8");
  const rls = readFileSync(rlsPath, "utf8");

  it("stores opportunities and occurrence responses with owner identity", () => {
    expect(tables).toContain("create table public.recurring_opportunities");
    expect(tables).toContain("create table public.recurring_occurrences");
    expect(tables).toContain("create table public.recurrence_preferences");
    expect(tables).toContain(
      "user_id uuid not null references auth.users (id) on delete cascade",
    );
    expect(tables).toContain("unique (opportunity_id, occurrence_key)");
  });

  it("enables owner-only RLS and denies anonymous access", () => {
    expect(rls).toContain(
      "alter table public.recurring_opportunities enable row level security",
    );
    expect(rls).toContain(
      "revoke all on table public.recurring_opportunities from anon, authenticated, public",
    );
    expect(rls).toContain("create policy recurring_opportunities_select_own");
    expect(rls).toContain("using (user_id = auth.uid())");
    expect(rls).not.toContain("to anon");
  });
});
