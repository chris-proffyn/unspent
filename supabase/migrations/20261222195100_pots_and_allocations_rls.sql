-- Owner-only access for pots and allocations.

alter table public.pots enable row level security;
alter table public.pot_allocations enable row level security;

revoke all on table public.pots from anon, authenticated, public;
revoke all on table public.pot_allocations from anon, authenticated, public;

grant select, insert, update, delete on table public.pots to authenticated;
grant select, insert, update, delete on table public.pot_allocations to authenticated;

create policy pots_select_own
on public.pots
for select
to authenticated
using (user_id = auth.uid());

create policy pots_insert_own
on public.pots
for insert
to authenticated
with check (user_id = auth.uid());

create policy pots_update_own
on public.pots
for update
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy pots_delete_own
on public.pots
for delete
to authenticated
using (user_id = auth.uid());

create policy pot_allocations_select_own
on public.pot_allocations
for select
to authenticated
using (user_id = auth.uid());

create policy pot_allocations_insert_own
on public.pot_allocations
for insert
to authenticated
with check (user_id = auth.uid());

create policy pot_allocations_update_own
on public.pot_allocations
for update
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy pot_allocations_delete_own
on public.pot_allocations
for delete
to authenticated
using (user_id = auth.uid());
