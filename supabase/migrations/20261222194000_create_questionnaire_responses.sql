-- Voluntary questionnaire answers for the authenticated workspace.

create table public.questionnaire_responses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  status text not null check (status in ('in_progress', 'completed', 'dismissed')),
  current_step integer not null default 0 check (current_step >= 0 and current_step <= 8),
  answers jsonb not null default '{}'::jsonb,
  seed_confirmed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.questionnaire_responses is
  'Optional user-profile questionnaire answers. Missing answers stay unanswered and are not stored as zero.';

create trigger questionnaire_responses_set_updated_at
before update on public.questionnaire_responses
for each row
execute function public.set_updated_at();
