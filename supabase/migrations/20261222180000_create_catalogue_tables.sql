-- User-owned catalogue records. Shared source catalogue data is not stored.
-- RLS is added in the following migration.

create table public.user_price_overrides (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  item_key text not null,
  amount_pence integer not null check (amount_pence >= 0),
  currency text not null default 'GBP' check (currency = 'GBP'),
  provenance text not null check (provenance in ('user_adjustment', 'manual_entry')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, item_key)
);

create table public.favourites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  item_key text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, item_key)
);

create table public.custom_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  label text not null check (char_length(trim(label)) > 0),
  amount_pence integer not null check (amount_pence >= 0),
  currency text not null default 'GBP' check (currency = 'GBP'),
  provenance text not null default 'manual_entry' check (provenance = 'manual_entry'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.user_price_overrides is
  'Standing user prices that override Open Prices observations for that user.';
comment on table public.favourites is
  'Favourite catalogue items belonging to an authenticated user.';
comment on table public.custom_items is
  'User-created catalogue items with a label and price.';

create index user_price_overrides_user_id_idx
  on public.user_price_overrides (user_id);
create index favourites_user_id_idx
  on public.favourites (user_id);
create index custom_items_user_id_idx
  on public.custom_items (user_id);

create trigger user_price_overrides_set_updated_at
before update on public.user_price_overrides
for each row
execute function public.set_updated_at();

create trigger favourites_set_updated_at
before update on public.favourites
for each row
execute function public.set_updated_at();

create trigger custom_items_set_updated_at
before update on public.custom_items
for each row
execute function public.set_updated_at();
