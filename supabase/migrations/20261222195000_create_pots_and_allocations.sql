-- Personal pots and allocations of recorded unspent amounts.

create table public.pots (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(trim(name)) > 0),
  target_amount_pence integer check (
    target_amount_pence is null or target_amount_pence > 0
  ),
  target_date date,
  status text not null default 'active' check (status in ('active', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.pot_allocations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  pot_id uuid not null references public.pots (id) on delete cascade,
  recorded_event_id uuid not null references public.recorded_events (id) on delete cascade,
  amount_pence integer not null check (amount_pence > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (pot_id, recorded_event_id)
);

comment on table public.pots is
  'Personal savings pots or goals. Creating a pot does not create a bank account or record an unspent amount.';
comment on table public.pot_allocations is
  'Manual allocations of recorded unspent amounts to pots. Allocations do not create additional unspent amounts.';

create index pots_user_id_idx on public.pots (user_id);
create index pot_allocations_user_id_idx on public.pot_allocations (user_id);
create index pot_allocations_event_id_idx on public.pot_allocations (recorded_event_id);

create trigger pots_set_updated_at
before update on public.pots
for each row
execute function public.set_updated_at();

create trigger pot_allocations_set_updated_at
before update on public.pot_allocations
for each row
execute function public.set_updated_at();
