import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const tablesPath = resolve(
  __dirname,
  "../../../supabase/migrations/20261222194000_create_questionnaire_responses.sql",
);
const rlsPath = resolve(
  __dirname,
  "../../../supabase/migrations/20261222194100_questionnaire_responses_rls.sql",
);

describe("questionnaire migrations", () => {
  const tables = readFileSync(tablesPath, "utf8");
  const rls = readFileSync(rlsPath, "utf8");

  it("stores voluntary answers with owner identity and timestamps", () => {
    expect(tables).toContain("create table public.questionnaire_responses");
    expect(tables).toContain(
      "user_id uuid not null unique references auth.users (id) on delete cascade",
    );
    expect(tables).toContain("answers jsonb not null");
    expect(tables).toContain("seed_confirmed boolean not null default false");
  });

  it("enables owner-only RLS and denies anonymous access", () => {
    expect(rls).toContain(
      "alter table public.questionnaire_responses enable row level security",
    );
    expect(rls).toContain(
      "revoke all on table public.questionnaire_responses from anon, authenticated, public",
    );
    expect(rls).toContain("create policy questionnaire_responses_select_own");
    expect(rls).toContain("using (user_id = auth.uid())");
    expect(rls).not.toContain("to anon");
  });
});
