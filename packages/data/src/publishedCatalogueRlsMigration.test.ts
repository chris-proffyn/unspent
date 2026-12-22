import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const migrationPath = resolve(
  __dirname,
  "../../../supabase/migrations/20261222190100_published_catalogue_rls.sql",
);

describe("published catalogue RLS migration", () => {
  const sql = readFileSync(migrationPath, "utf8");

  it("lets authenticated users read published catalogue items", () => {
    expect(sql).toContain(
      "alter table public.catalogue_items enable row level security",
    );
    expect(sql).toContain(
      "revoke all on table public.catalogue_items from anon, authenticated, public",
    );
    expect(sql).toContain(
      "grant select on table public.catalogue_items to authenticated",
    );
    expect(sql).toContain("create policy catalogue_items_select_published");
    expect(sql).toContain("using (status = 'published')");
  });

  it("does not grant client writes to the shared catalogue", () => {
    expect(sql).not.toContain("grant insert");
    expect(sql).not.toContain("grant update");
    expect(sql).not.toContain("grant delete");
    expect(sql).not.toContain("to anon");
  });
});
