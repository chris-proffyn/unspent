# Unspent Recurrence Access Paths

**Version:** 0.1  
**Date:** 22 December 2026  
**Status:** Documents the allowed and denied access paths for the implemented recurrence domain. Recurring opportunities belong to the authenticated user. Client apps must not call Supabase directly.

## 1. Sources

- [unspent_RECURRENCE_DOMAIN.md](unspent_RECURRENCE_DOMAIN.md) sections 5 and 8
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-F30`, `US-F31`, `US-F32`, `US-D05`
- `supabase/migrations/20261222200000_create_recurring_opportunities.sql`
- `supabase/migrations/20261222200100_recurring_opportunities_rls.sql`

## 2. Identity

- Identity comes from Supabase Auth `auth.uid()`.
- Recurring opportunities, occurrences and preferences use `user_id` equal to the authenticated user ID.
- Client apps use the public anon key only. Service-role keys must not be used in client code.
- Immediate account deletion removes the user's recurrence records through the foreign key to `auth.users`.

## 3. Allowed paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Authenticated owner | Read own opportunities | `select` on `public.recurring_opportunities` where `user_id = auth.uid()` | Rows returned |
| Authenticated owner | Create, change, pause or discontinue | `insert` or `update` on `public.recurring_opportunities` with `user_id = auth.uid()` | Row saved |
| Authenticated owner | Record an occurrence response | `insert` on `public.recurring_occurrences` with `user_id = auth.uid()` | Row saved |
| Authenticated owner | Manage reminder preferences | `insert` or `update` on `public.recurrence_preferences` with `user_id = auth.uid()` | Row saved |
| Data-access layer | Recurrence operations | `packages/data` recurrence helpers using the public client | Success or a clear failure |

## 4. Denied paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Signed-out user | Read any recurrence row | `select` as `anon` | Denied |
| Signed-out user | Write any recurrence row | `insert`, `update` or `delete` as `anon` | Denied |
| Authenticated user A | Read user B's recurrence rows | `select` where `user_id` is not `auth.uid()` | Denied; no row returned |
| Authenticated user A | Write user B's recurrence rows | `insert`, `update` or `delete` where `user_id` is not `auth.uid()` | Denied |
| Authenticated owner | Record a saving from a declined prompt | `respondWithoutRecording` | Occurrence saved; no recorded event |
| Client app | Direct Supabase call from UI | UI importing `@supabase/supabase-js` | Not permitted |
| Client app | Service-role access | Reading or logging a service-role key | Not permitted |

## 5. Enforcement

- RLS is enabled on the three recurrence tables.
- Table grants are revoked from `anon` and `public`.
- Authenticated users have select, insert, update and delete grants together with owner-only policies.
- Confirmed occurrences use a stable submission key so a retry keeps the first recording.
- Client-side checks are not a security control.
- UI code must call `packages/data`, not Supabase directly.

## 6. Verification status

- Migration contents are covered by Jest tests that do not need a live Supabase project.
- Helper tests cover due prompts, paused opportunities, stable occurrence keys, unauthenticated rejection and declining without recording.
- Live checks on 22 December 2026: a signed-in user created a daily opportunity, saw the in-app prompt, declined it, and no saving was recorded. A second opportunity was confirmed for £3.20. Dashboard recorded totals updated to £4.49. Quiet times were not invented.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Documented the allowed and denied access paths for the implemented recurrence domain. |
