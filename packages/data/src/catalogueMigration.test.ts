import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const migrationPath = resolve(
  __dirname,
  "../../../supabase/migrations/20261222180000_create_catalogue_tables.sql",
);

describe("catalogue tables migration", () => {
  const sql = readFileSync(migrationPath, "utf8");

  it("creates user-owned catalogue tables keyed to the authenticated user", () => {
    expect(sql).toContain("create table public.user_price_overrides");
    expect(sql).toContain("create table public.favourites");
    expect(sql).toContain("create table public.custom_items");
    expect(sql).toContain(
      "user_id uuid not null references auth.users (id) on delete cascade",
    );
  });

  it("stores money as integer pence and records provenance", () => {
    expect(sql).toContain("amount_pence integer not null check (amount_pence >= 0)");
    expect(sql).toContain(
      "provenance text not null check (provenance in ('user_adjustment', 'manual_entry'))",
    );
    expect(sql).toContain("unique (user_id, item_key)");
  });
});
