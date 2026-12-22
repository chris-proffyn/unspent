-- Recurring savings opportunities and occurrence responses.

create table public.recurring_opportunities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  item_key text,
  item_code text,
  display_name text not null check (char_length(trim(display_name)) > 0),
  category_key text,
  usual_amount_pence integer not null check (usual_amount_pence > 0),
  frequency text not null check (frequency in ('daily', 'weekly', 'monthly')),
  due_weekday integer check (due_weekday is null or due_weekday between 1 and 7),
  due_day_of_month integer check (
    due_day_of_month is null or due_day_of_month between 1 and 31
  ),
  due_time text not null check (due_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  status text not null default 'active' check (
    status in ('active', 'paused', 'discontinued')
  ),
  notifications_enabled boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.recurring_occurrences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  opportunity_id uuid not null references public.recurring_opportunities (id) on delete cascade,
  occurrence_key text not null,
  response text not null check (response in ('confirmed', 'declined', 'dismissed', 'missed')),
  recorded_event_id uuid references public.recorded_events (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (opportunity_id, occurrence_key)
);

create table public.recurrence_preferences (
  user_id uuid primary key references auth.users (id) on delete cascade,
  notifications_enabled boolean not null default false,
  reminder_preference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.recurring_opportunities is
  'User-defined recurring savings opportunities. Creating an opportunity does not record an unspent amount.';
comment on table public.recurring_occurrences is
  'Occurrence responses. A missed, dismissed or declined occurrence does not record a saving.';
comment on table public.recurrence_preferences is
  'Reminder preferences. A preference is not OS notification permission.';

create index recurring_opportunities_user_id_idx
  on public.recurring_opportunities (user_id);
create index recurring_occurrences_user_id_idx
  on public.recurring_occurrences (user_id);

create trigger recurring_opportunities_set_updated_at
before update on public.recurring_opportunities
for each row
execute function public.set_updated_at();

create trigger recurring_occurrences_set_updated_at
before update on public.recurring_occurrences
for each row
execute function public.set_updated_at();

create trigger recurrence_preferences_set_updated_at
before update on public.recurrence_preferences
for each row
execute function public.set_updated_at();
