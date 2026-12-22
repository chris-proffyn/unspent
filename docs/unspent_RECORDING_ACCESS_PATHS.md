# Unspent Recording Access Paths

**Version:** 0.2  
**Date:** 22 December 2026  
**Status:** Documents the allowed and denied access paths for the implemented recording domain. Recorded events belong to the authenticated user. Client apps must not call Supabase directly.

## 1. Sources

- [unspent_RECORDING_DOMAIN.md](unspent_RECORDING_DOMAIN.md) sections 5.3, 5.4 and 8
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-F20`, `US-F21`, `US-F22`, `US-D04`
- `supabase/migrations/20261222193000_create_recorded_events.sql`
- `supabase/migrations/20261222193100_recorded_events_rls.sql`

## 2. Identity

- Identity comes from Supabase Auth `auth.uid()`.
- Recorded events use `user_id` equal to the authenticated user ID.
- Client apps use the public anon key only. Service-role keys must not be used in client code.
- Immediate account deletion removes the user's recorded events through the foreign key to `auth.users`.

## 3. Allowed paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Authenticated owner | Read own recorded events | `select` on `public.recorded_events` where `user_id = auth.uid()` | Rows returned |
| Authenticated owner | Record an event | `insert` on `public.recorded_events` with `user_id = auth.uid()` | Row saved |
| Authenticated owner | Update an event that is not in an account transfer | `update` on `public.recorded_events` where `user_id = auth.uid()` and `included_in_account_transfer = false` | Row updated |
| Authenticated owner | Delete an event that is not in an account transfer | `delete` on `public.recorded_events` where `user_id = auth.uid()` and `included_in_account_transfer = false` | Row deleted |
| Data-access layer | Recording operations | `packages/data` recording helpers using the public client | Success or a clear failure |

## 4. Denied paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Signed-out user | Read any recorded event | `select` on `public.recorded_events` as `anon` | Denied |
| Signed-out user | Write any recorded event | `insert`, `update` or `delete` as `anon` | Denied |
| Authenticated user A | Read user B's recorded events | `select` where `user_id` is not `auth.uid()` | Denied; no row returned |
| Authenticated user A | Write user B's recorded events | `insert`, `update` or `delete` where `user_id` is not `auth.uid()` | Denied |
| Authenticated owner | Update or delete an event included in an account transfer | Application update or delete while `included_in_account_transfer` is true | Refused before the write |
| Client app | Direct Supabase call from UI | UI importing `@supabase/supabase-js` | Not permitted |
| Client app | Service-role access | Reading or logging a service-role key | Not permitted |
| Administrator | Read another user's recorded events | Any admin select of `public.recorded_events` | Denied; there is no administrator select policy |

## 5. Enforcement

- RLS is enabled on `public.recorded_events`.
- Table grants are revoked from `anon` and `public`.
- Authenticated users have select, insert, update and delete grants together with owner-only policies.
- The transfer lock is enforced in `packages/data`. V1 has no account transfers, so the flag stays false unless a later transfer sets it.
- Client-side checks are not a security control.
- UI code must call `packages/data`, not Supabase directly.

## 6. Verification status

- Migration contents are covered by Jest tests that do not need a live Supabase project.
- Mocked data-access tests cover signed-out rejection, same-submission retry, repeat confirmation and transfer-locked updates.
- Live checks on 22 December 2026: RLS is enabled. `anon` cannot select. An authenticated owner could read their own events. Another authenticated identity could not read those rows. A signed-in user recorded an avoided purchase, updated it, confirmed a repeat, recorded a lower-cost alternative only after confirming a comparable quantity, and deleted an event. Browsing the catalogue did not create an event. A zero difference was not recorded. The temporary test user was removed afterwards.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Documented the allowed and denied access paths for the implemented recording domain. |
| 0.2 | 22 December 2026 | Recorded that an administrator cannot read another user's recorded events. |
