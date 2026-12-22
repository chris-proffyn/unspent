-- Owner-only access for the private workspace record.
-- Default posture is deny: RLS is enabled and anon has no grants.

alter table public.profiles enable row level security;

revoke all on table public.profiles from anon, authenticated, public;
grant select, insert, update, delete on table public.profiles to authenticated;

create policy profiles_select_own
on public.profiles
for select
to authenticated
using (id = auth.uid());

create policy profiles_insert_own
on public.profiles
for insert
to authenticated
with check (id = auth.uid());

create policy profiles_update_own
on public.profiles
for update
to authenticated
using (id = auth.uid())
with check (id = auth.uid());

create policy profiles_delete_own
on public.profiles
for delete
to authenticated
using (id = auth.uid());
