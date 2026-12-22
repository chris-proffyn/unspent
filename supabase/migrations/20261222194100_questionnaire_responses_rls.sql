-- Owner-only access for questionnaire answers.

alter table public.questionnaire_responses enable row level security;

revoke all on table public.questionnaire_responses from anon, authenticated, public;

grant select, insert, update, delete on table public.questionnaire_responses to authenticated;

create policy questionnaire_responses_select_own
on public.questionnaire_responses
for select
to authenticated
using (user_id = auth.uid());

create policy questionnaire_responses_insert_own
on public.questionnaire_responses
for insert
to authenticated
with check (user_id = auth.uid());

create policy questionnaire_responses_update_own
on public.questionnaire_responses
for update
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy questionnaire_responses_delete_own
on public.questionnaire_responses
for delete
to authenticated
using (user_id = auth.uid());
