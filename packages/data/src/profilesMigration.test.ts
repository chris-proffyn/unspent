import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const migrationPath = resolve(
  __dirname,
  "../../../supabase/migrations/20261222163300_create_profiles.sql",
);

describe("profiles workspace migration", () => {
  const sql = readFileSync(migrationPath, "utf8");

  it("creates a profiles table keyed to the authenticated user", () => {
    expect(sql).toContain("create table public.profiles");
    expect(sql).toContain(
      "id uuid primary key references auth.users (id) on delete cascade",
    );
  });

  it("includes the required timestamps and updated_at trigger", () => {
    expect(sql).toContain("created_at timestamptz not null default now()");
    expect(sql).toContain("updated_at timestamptz not null default now()");
    expect(sql).toContain("profiles_set_updated_at");
  });
});
