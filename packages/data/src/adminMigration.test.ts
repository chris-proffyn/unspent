import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const schemaPath = resolve(
  __dirname,
  "../../../supabase/migrations/20261222210000_create_admin_portal.sql",
);
const rlsPath = resolve(
  __dirname,
  "../../../supabase/migrations/20261222210100_admin_portal_rls.sql",
);

describe("admin portal migrations", () => {
  const schema = readFileSync(schemaPath, "utf8");
  const rls = readFileSync(rlsPath, "utf8");

  it("adds disable, roles, audit and questionnaire definition storage", () => {
    expect(schema).toContain("disabled_at timestamptz");
    expect(schema).toContain("create table public.admin_roles");
    expect(schema).toContain("create table public.admin_audit_events");
    expect(schema).toContain("create table public.questionnaire_definitions");
    expect(schema).toContain("check (status in ('published', 'retired'))");
  });

  it("enforces administrator access in the database", () => {
    expect(rls).toContain("create or replace function public.is_admin()");
    expect(rls).toContain("create policy catalogue_items_insert_admin");
    expect(rls).toContain("create policy questionnaire_definitions_update_admin");
    expect(rls).toContain("admin_system_counts");
    expect(rls).not.toContain("questionnaire_responses_select_admin");
  });
});
