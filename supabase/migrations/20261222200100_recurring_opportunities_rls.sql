-- Owner-only access for recurring opportunities, occurrences and preferences.

alter table public.recurring_opportunities enable row level security;
alter table public.recurring_occurrences enable row level security;
alter table public.recurrence_preferences enable row level security;

revoke all on table public.recurring_opportunities from anon, authenticated, public;
revoke all on table public.recurring_occurrences from anon, authenticated, public;
revoke all on table public.recurrence_preferences from anon, authenticated, public;

grant select, insert, update, delete on table public.recurring_opportunities to authenticated;
grant select, insert, update, delete on table public.recurring_occurrences to authenticated;
grant select, insert, update, delete on table public.recurrence_preferences to authenticated;

create policy recurring_opportunities_select_own
on public.recurring_opportunities
for select
to authenticated
using (user_id = auth.uid());

create policy recurring_opportunities_insert_own
on public.recurring_opportunities
for insert
to authenticated
with check (user_id = auth.uid());

create policy recurring_opportunities_update_own
on public.recurring_opportunities
for update
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy recurring_opportunities_delete_own
on public.recurring_opportunities
for delete
to authenticated
using (user_id = auth.uid());

create policy recurring_occurrences_select_own
on public.recurring_occurrences
for select
to authenticated
using (user_id = auth.uid());

create policy recurring_occurrences_insert_own
on public.recurring_occurrences
for insert
to authenticated
with check (user_id = auth.uid());

create policy recurring_occurrences_update_own
on public.recurring_occurrences
for update
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy recurring_occurrences_delete_own
on public.recurring_occurrences
for delete
to authenticated
using (user_id = auth.uid());

create policy recurrence_preferences_select_own
on public.recurrence_preferences
for select
to authenticated
using (user_id = auth.uid());

create policy recurrence_preferences_insert_own
on public.recurrence_preferences
for insert
to authenticated
with check (user_id = auth.uid());

create policy recurrence_preferences_update_own
on public.recurrence_preferences
for update
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy recurrence_preferences_delete_own
on public.recurrence_preferences
for delete
to authenticated
using (user_id = auth.uid());
