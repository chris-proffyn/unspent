-- Admin portal schema: roles, disable flag, audit, questionnaire definition,
-- and catalogue retired status. RLS is added in the following migration.

alter table public.profiles
  add column if not exists email text,
  add column if not exists disabled_at timestamptz;

comment on column public.profiles.email is
  'Account email copied from auth.users for administrator support metadata.';
comment on column public.profiles.disabled_at is
  'When set, the account is disabled. Data is kept. The user cannot sign in.';

update public.profiles as profiles
set email = users.email
from auth.users as users
where users.id = profiles.id
  and profiles.email is null;

create or replace function public.sync_profile_email()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.profiles
  set email = new.email
  where id = new.id;
  return new;
end;
$$;

drop trigger if exists profiles_sync_email_from_auth on auth.users;
create trigger profiles_sync_email_from_auth
after insert or update of email on auth.users
for each row
execute function public.sync_profile_email();

create or replace function public.set_profile_email_on_insert()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.email is null then
    select users.email into new.email
    from auth.users as users
    where users.id = new.id;
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_set_email_on_insert on public.profiles;
create trigger profiles_set_email_on_insert
before insert on public.profiles
for each row
execute function public.set_profile_email_on_insert();

create table public.admin_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  granted_at timestamptz not null default now(),
  granted_by uuid references auth.users (id) on delete set null
);

comment on table public.admin_roles is
  'Administrator role for an authenticated user. The first administrator is seeded outside the portal.';

create table public.admin_audit_events (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid not null references auth.users (id) on delete cascade,
  action text not null check (char_length(trim(action)) > 0),
  target_type text not null check (char_length(trim(target_type)) > 0),
  target_id text,
  summary text not null check (char_length(trim(summary)) > 0),
  created_at timestamptz not null default now()
);

comment on table public.admin_audit_events is
  'Append-only administrator audit trail. Secrets are not stored.';

create index admin_audit_events_created_at_idx
  on public.admin_audit_events (created_at desc);

create table public.questionnaire_definitions (
  id text primary key default 'current' check (id = 'current'),
  content jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

comment on table public.questionnaire_definitions is
  'Maintained user-profile questionnaire definition. Answers stay in questionnaire_responses.';

create trigger questionnaire_definitions_set_updated_at
before update on public.questionnaire_definitions
for each row
execute function public.set_updated_at();

alter table public.catalogue_items
  drop constraint if exists catalogue_items_status_check;

alter table public.catalogue_items
  add constraint catalogue_items_status_check
  check (status in ('published', 'retired'));

insert into public.questionnaire_definitions (id, content)
values (
  'current',
  '{
    "welcomeTitle": "Let''s make the little things add up.",
    "welcomeBody": "Tell us a little about you and we''ll make Unspent more personal. You can skip anything and change your answers later.",
    "goalsHelper": "Pick the things that matter to you.",
    "habitsHelper": "Choose the ones you make regularly and might like to track.",
    "routineHelper": "A rough idea is fine.",
    "subscriptionsPrompt": "Which subscriptions do you have? List the ones you pay for. You can add your own.",
    "contextsHelper": "Help us understand your everyday routine.",
    "weeklyAimHelper": "Set a savings aim if you like. Every little bit counts.",
    "goals": [
      {"key": "holiday", "label": "A holiday"},
      {"key": "little-treat", "label": "A little treat"},
      {"key": "big-purchase", "label": "A big purchase"},
      {"key": "time-with-family-or-friends", "label": "Time with family or friends"},
      {"key": "emergency-cushion", "label": "An emergency cushion"},
      {"key": "something-for-my-home", "label": "Something for my home"},
      {"key": "personal-goal", "label": "A personal goal"},
      {"key": "just-see-what-adds-up", "label": "Just see what adds up"}
    ],
    "habits": [
      {"key": "coffee-or-drinks-on-the-go", "label": "Coffee or drinks on the go"},
      {"key": "snacks-and-treats", "label": "Snacks and treats"},
      {"key": "lunch-on-the-go", "label": "Lunch on the go"},
      {"key": "takeaways-or-meals-out", "label": "Takeaways or meals out"},
      {"key": "social-drinks", "label": "Social drinks"},
      {"key": "travel-or-taxis", "label": "Travel or taxis"},
      {"key": "shopping", "label": "Shopping"},
      {"key": "entertainment", "label": "Entertainment"},
      {"key": "subscriptions", "label": "Subscriptions"},
      {"key": "something-else", "label": "Something else"},
      {"key": "not-sure-yet", "label": "Not sure yet"}
    ],
    "frequencies": [
      {"key": "most_days", "label": "Most days"},
      {"key": "few_times_a_week", "label": "A few times a week"},
      {"key": "once_a_week", "label": "Once a week"},
      {"key": "few_times_a_month", "label": "A few times a month"},
      {"key": "occasionally", "label": "Occasionally"},
      {"key": "it_varies", "label": "It varies"}
    ],
    "changePreferences": [
      {"key": "skip_sometimes", "label": "Skip it sometimes"},
      {"key": "lower_cost_alternative", "label": "Choose a lower-cost alternative"},
      {"key": "buy_less_often", "label": "Buy it less often"},
      {"key": "just_keep_track", "label": "Just keep track for now"}
    ],
    "subscriptionChangePreferences": [
      {"key": "reduce_overall_spend", "label": "Reduce overall subscription spend"},
      {"key": "just_keep_track", "label": "Just keep track for now"}
    ],
    "contexts": [
      {"key": "way-to-work-or-study", "label": "On my way to work or study"},
      {"key": "during-a-break", "label": "During a break"},
      {"key": "out-and-about", "label": "When I''m out and about"},
      {"key": "while-socialising", "label": "While socialising"},
      {"key": "in-the-evenings", "label": "In the evenings"},
      {"key": "at-weekends", "label": "At weekends"},
      {"key": "while-browsing-online", "label": "While browsing online"},
      {"key": "no-particular-pattern", "label": "No particular pattern"}
    ],
    "weeklyAimOptions": [
      {"key": "500", "label": "£5", "amountPence": 500},
      {"key": "1000", "label": "£10", "amountPence": 1000},
      {"key": "2000", "label": "£20", "amountPence": 2000},
      {"key": "5000", "label": "£50", "amountPence": 5000},
      {"key": "custom", "label": "My own amount", "amountPence": null},
      {"key": "none", "label": "No target yet", "amountPence": null}
    ],
    "reminderPreferences": [
      {"key": "daily_nudge", "label": "A little daily nudge"},
      {"key": "chosen_routines", "label": "Remind me about my chosen routines"},
      {"key": "weekly_check_in", "label": "A weekly check-in"},
      {"key": "show_progress", "label": "Just show me my progress"},
      {"key": "no_reminders", "label": "No reminders, thanks"}
    ]
  }'::jsonb
)
on conflict (id) do nothing;
