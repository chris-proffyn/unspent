-- User-owned recorded unspent events. RLS is added in the following migration.

create table public.recorded_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  submission_key text not null,
  item_key text,
  item_code text,
  display_name text not null check (char_length(trim(display_name)) > 0),
  category_key text,
  event_kind text not null check (event_kind in ('avoided_purchase', 'lower_cost_alternative')),
  quantity numeric not null check (quantity > 0),
  currency text not null default 'GBP' check (currency = 'GBP'),
  calculation_method text not null check (calculation_method in ('avoided_purchase', 'lower_cost_alternative')),
  provenance text not null check (provenance in ('source_default', 'user_adjustment', 'manual_entry', 'estimate')),
  expected_spend_pence integer not null check (expected_spend_pence >= 0),
  actual_spend_pence integer not null check (actual_spend_pence >= 0),
  confirmed_amount_pence integer not null check (confirmed_amount_pence > 0),
  comparison_inputs jsonb not null default '{}'::jsonb,
  benefit_basis text not null check (benefit_basis in ('avoided', 'pack_purchase', 'unit_use')),
  comparable_quantity_confirmed boolean not null default false,
  event_date date not null,
  included_in_account_transfer boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, submission_key),
  check (
    (
      event_kind = 'avoided_purchase'
      and calculation_method = 'avoided_purchase'
      and actual_spend_pence = 0
      and confirmed_amount_pence = expected_spend_pence
      and benefit_basis = 'avoided'
    )
    or (
      event_kind = 'lower_cost_alternative'
      and calculation_method = 'lower_cost_alternative'
      and confirmed_amount_pence = expected_spend_pence - actual_spend_pence
      and confirmed_amount_pence > 0
      and benefit_basis in ('pack_purchase', 'unit_use')
    )
  )
);

comment on table public.recorded_events is
  'Confirmed unspent events belonging to an authenticated user.';

create index recorded_events_user_id_idx
  on public.recorded_events (user_id, event_date desc, created_at desc);

create trigger recorded_events_set_updated_at
before update on public.recorded_events
for each row
execute function public.set_updated_at();
