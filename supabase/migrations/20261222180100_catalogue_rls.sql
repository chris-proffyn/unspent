-- Owner-only access for user catalogue records.
-- Default posture is deny: RLS is enabled and anon has no grants.

alter table public.user_price_overrides enable row level security;
alter table public.favourites enable row level security;
alter table public.custom_items enable row level security;

revoke all on table public.user_price_overrides from anon, authenticated, public;
revoke all on table public.favourites from anon, authenticated, public;
revoke all on table public.custom_items from anon, authenticated, public;

grant select, insert, update, delete on table public.user_price_overrides to authenticated;
grant select, insert, update, delete on table public.favourites to authenticated;
grant select, insert, update, delete on table public.custom_items to authenticated;

create policy user_price_overrides_select_own
on public.user_price_overrides
for select
to authenticated
using (user_id = auth.uid());

create policy user_price_overrides_insert_own
on public.user_price_overrides
for insert
to authenticated
with check (user_id = auth.uid());

create policy user_price_overrides_update_own
on public.user_price_overrides
for update
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy user_price_overrides_delete_own
on public.user_price_overrides
for delete
to authenticated
using (user_id = auth.uid());

create policy favourites_select_own
on public.favourites
for select
to authenticated
using (user_id = auth.uid());

create policy favourites_insert_own
on public.favourites
for insert
to authenticated
with check (user_id = auth.uid());

create policy favourites_update_own
on public.favourites
for update
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy favourites_delete_own
on public.favourites
for delete
to authenticated
using (user_id = auth.uid());

create policy custom_items_select_own
on public.custom_items
for select
to authenticated
using (user_id = auth.uid());

create policy custom_items_insert_own
on public.custom_items
for insert
to authenticated
with check (user_id = auth.uid());

create policy custom_items_update_own
on public.custom_items
for update
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy custom_items_delete_own
on public.custom_items
for delete
to authenticated
using (user_id = auth.uid());
