import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const migrationPath = resolve(
  __dirname,
  "../../../supabase/migrations/20261222180100_catalogue_rls.sql",
);

describe("catalogue RLS migration", () => {
  const sql = readFileSync(migrationPath, "utf8");

  it("enables RLS and denies anonymous table access", () => {
    expect(sql).toContain(
      "alter table public.user_price_overrides enable row level security",
    );
    expect(sql).toContain(
      "alter table public.favourites enable row level security",
    );
    expect(sql).toContain(
      "alter table public.custom_items enable row level security",
    );
    expect(sql).toContain(
      "revoke all on table public.user_price_overrides from anon, authenticated, public",
    );
    expect(sql).toContain(
      "revoke all on table public.favourites from anon, authenticated, public",
    );
    expect(sql).toContain(
      "revoke all on table public.custom_items from anon, authenticated, public",
    );
  });

  it("allows only the authenticated owner to read and write catalogue records", () => {
    expect(sql).toContain("create policy user_price_overrides_select_own");
    expect(sql).toContain("create policy favourites_select_own");
    expect(sql).toContain("create policy custom_items_select_own");
    expect(sql).toContain("using (user_id = auth.uid())");
    expect(sql).toContain("with check (user_id = auth.uid())");
    expect(sql).not.toContain("to anon");
  });
});
