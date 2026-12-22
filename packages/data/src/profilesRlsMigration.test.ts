import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const migrationPath = resolve(
  __dirname,
  "../../../supabase/migrations/20261222163400_profiles_rls.sql",
);

describe("profiles RLS migration", () => {
  const sql = readFileSync(migrationPath, "utf8");

  it("enables RLS and denies anonymous table access", () => {
    expect(sql).toContain("alter table public.profiles enable row level security");
    expect(sql).toContain(
      "revoke all on table public.profiles from anon, authenticated, public",
    );
  });

  it("allows only the authenticated owner to read and write their profile", () => {
    expect(sql).toContain("create policy profiles_select_own");
    expect(sql).toContain("create policy profiles_insert_own");
    expect(sql).toContain("create policy profiles_update_own");
    expect(sql).toContain("create policy profiles_delete_own");
    expect(sql).toContain("using (id = auth.uid())");
    expect(sql).toContain("with check (id = auth.uid())");
    expect(sql).not.toContain("to anon");
  });
});
