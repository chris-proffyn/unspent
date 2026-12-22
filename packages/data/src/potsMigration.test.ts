import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const tablesPath = resolve(
  __dirname,
  "../../../supabase/migrations/20261222195000_create_pots_and_allocations.sql",
);
const rlsPath = resolve(
  __dirname,
  "../../../supabase/migrations/20261222195100_pots_and_allocations_rls.sql",
);

describe("pots migrations", () => {
  const tables = readFileSync(tablesPath, "utf8");
  const rls = readFileSync(rlsPath, "utf8");

  it("stores pots and integer-pence allocations with owner identity", () => {
    expect(tables).toContain("create table public.pots");
    expect(tables).toContain("create table public.pot_allocations");
    expect(tables).toContain(
      "user_id uuid not null references auth.users (id) on delete cascade",
    );
    expect(tables).toContain("amount_pence integer not null check (amount_pence > 0)");
    expect(tables).toContain(
      "recorded_event_id uuid not null references public.recorded_events (id) on delete cascade",
    );
    expect(tables).toContain("unique (pot_id, recorded_event_id)");
  });

  it("enables owner-only RLS and denies anonymous access", () => {
    expect(rls).toContain("alter table public.pots enable row level security");
    expect(rls).toContain(
      "alter table public.pot_allocations enable row level security",
    );
    expect(rls).toContain(
      "revoke all on table public.pots from anon, authenticated, public",
    );
    expect(rls).toContain("create policy pots_select_own");
    expect(rls).toContain("create policy pot_allocations_select_own");
    expect(rls).toContain("using (user_id = auth.uid())");
    expect(rls).not.toContain("to anon");
  });
});
