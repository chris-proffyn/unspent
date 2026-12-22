-- Authenticated users may read the published catalogue.
-- Client apps must not write shared catalogue data.

alter table public.catalogue_items enable row level security;

revoke all on table public.catalogue_items from anon, authenticated, public;

grant select on table public.catalogue_items to authenticated;

create policy catalogue_items_select_published
on public.catalogue_items
for select
to authenticated
using (status = 'published');
