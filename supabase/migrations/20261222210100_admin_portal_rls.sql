-- Admin portal RLS. Consumer owner-only paths stay in place.
-- Administrators cannot read another user's recorded events, pots or questionnaire answers.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_roles
    where user_id = auth.uid()
  );
$$;

create or replace function public.current_account_disabled()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and disabled_at is not null
  );
$$;

revoke all on function public.is_admin() from public, anon;
revoke all on function public.current_account_disabled() from public, anon;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.current_account_disabled() to authenticated;

alter table public.admin_roles enable row level security;
alter table public.admin_audit_events enable row level security;
alter table public.questionnaire_definitions enable row level security;

revoke all on table public.admin_roles from anon, authenticated, public;
revoke all on table public.admin_audit_events from anon, authenticated, public;
revoke all on table public.questionnaire_definitions from anon, authenticated, public;

grant select, insert, delete on table public.admin_roles to authenticated;
grant select, insert on table public.admin_audit_events to authenticated;
grant select, update on table public.questionnaire_definitions to authenticated;
grant insert, update on table public.catalogue_items to authenticated;
grant select on table public.catalogue_items to authenticated;

create policy admin_roles_select_admin
on public.admin_roles
for select
to authenticated
using (public.is_admin());

create policy admin_roles_insert_admin
on public.admin_roles
for insert
to authenticated
with check (public.is_admin());

create policy admin_roles_delete_admin
on public.admin_roles
for delete
to authenticated
using (public.is_admin());

create policy admin_audit_events_select_admin
on public.admin_audit_events
for select
to authenticated
using (public.is_admin());

create policy admin_audit_events_insert_admin
on public.admin_audit_events
for insert
to authenticated
with check (public.is_admin() and actor_id = auth.uid());

create policy questionnaire_definitions_select_authenticated
on public.questionnaire_definitions
for select
to authenticated
using (true);

create policy questionnaire_definitions_update_admin
on public.questionnaire_definitions
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy catalogue_items_select_admin
on public.catalogue_items
for select
to authenticated
using (public.is_admin());

create policy catalogue_items_insert_admin
on public.catalogue_items
for insert
to authenticated
with check (public.is_admin());

create policy catalogue_items_update_admin
on public.catalogue_items
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy profiles_select_admin
on public.profiles
for select
to authenticated
using (public.is_admin());

create policy profiles_update_admin_disable
on public.profiles
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

create or replace function public.protect_account_disable()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.disabled_at is distinct from old.disabled_at and not public.is_admin() then
    raise exception 'Administrator access is required.';
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_protect_account_disable on public.profiles;
create trigger profiles_protect_account_disable
before update on public.profiles
for each row
execute function public.protect_account_disable();

create or replace function public.admin_system_counts()
returns table (
  registered_accounts integer,
  disabled_accounts integer,
  published_catalogue_items integer,
  questionnaire_in_progress integer,
  questionnaire_completed integer,
  questionnaire_dismissed integer,
  recent_admin_actions integer
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'Administrator access is required.';
  end if;

  return query
  select
    (select count(*)::integer from public.profiles),
    (select count(*)::integer from public.profiles where disabled_at is not null),
    (select count(*)::integer from public.catalogue_items where status = 'published'),
    (select count(*)::integer from public.questionnaire_responses where status = 'in_progress'),
    (select count(*)::integer from public.questionnaire_responses where status = 'completed'),
    (select count(*)::integer from public.questionnaire_responses where status = 'dismissed'),
    (select count(*)::integer from public.admin_audit_events where created_at >= now() - interval '7 days');
end;
$$;

revoke all on function public.admin_system_counts() from public, anon;
grant execute on function public.admin_system_counts() to authenticated;
