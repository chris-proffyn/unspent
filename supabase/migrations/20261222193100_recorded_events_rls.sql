-- Owner-only access for recorded unspent events.

alter table public.recorded_events enable row level security;

revoke all on table public.recorded_events from anon, authenticated, public;

grant select, insert, update, delete on table public.recorded_events to authenticated;

create policy recorded_events_select_own
on public.recorded_events
for select
to authenticated
using (user_id = auth.uid());

create policy recorded_events_insert_own
on public.recorded_events
for insert
to authenticated
with check (user_id = auth.uid());

create policy recorded_events_update_own
on public.recorded_events
for update
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy recorded_events_delete_own
on public.recorded_events
for delete
to authenticated
using (user_id = auth.uid());
