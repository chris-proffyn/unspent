# Unspent Pots Access Paths

**Version:** 0.2  
**Date:** 22 December 2026  
**Status:** Documents the allowed and denied access paths for the implemented pots domain. Pots and allocations belong to the authenticated user. Client apps must not call Supabase directly.

## 1. Sources

- [unspent_POTS_DOMAIN.md](unspent_POTS_DOMAIN.md) sections 5 and 8
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-F50`, `US-F51`, `US-F52`, `US-D07`
- `supabase/migrations/20261222195000_create_pots_and_allocations.sql`
- `supabase/migrations/20261222195100_pots_and_allocations_rls.sql`

## 2. Identity

- Identity comes from Supabase Auth `auth.uid()`.
- Pots and allocations use `user_id` equal to the authenticated user ID.
- Client apps use the public anon key only. Service-role keys must not be used in client code.
- Immediate account deletion removes the user's pots and allocations through the foreign key to `auth.users`.
- Deleting a recorded event removes its allocations through the foreign key to `public.recorded_events`.

## 3. Allowed paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Authenticated owner | Read own pots | `select` on `public.pots` where `user_id = auth.uid()` | Rows returned |
| Authenticated owner | Create, edit or archive a pot | `insert` or `update` on `public.pots` with `user_id = auth.uid()` | Row saved |
| Authenticated owner | Read own allocations | `select` on `public.pot_allocations` where `user_id = auth.uid()` | Rows returned |
| Authenticated owner | Allocate, move or reduce an allocation | `insert`, `update` or `delete` on `public.pot_allocations` with `user_id = auth.uid()` | Row saved |
| Data-access layer | Pot operations | `packages/data` pot helpers using the public client | Success or a clear failure |

## 4. Denied paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Signed-out user | Read any pot or allocation | `select` as `anon` | Denied |
| Signed-out user | Write any pot or allocation | `insert`, `update` or `delete` as `anon` | Denied |
| Authenticated user A | Read user B's pots or allocations | `select` where `user_id` is not `auth.uid()` | Denied; no row returned |
| Authenticated user A | Write user B's pots or allocations | `insert`, `update` or `delete` where `user_id` is not `auth.uid()` | Denied |
| Authenticated owner | Allocate more than the recorded amount | `allocateToPots` when the event total would be exceeded | Refused |
| Authenticated owner | Allocate to an archived pot | `allocateToPots` or `moveAllocation` to an archived pot | Refused |
| Client app | Direct Supabase call from UI | UI importing `@supabase/supabase-js` | Not permitted |
| Client app | Service-role access | Reading or logging a service-role key | Not permitted |
| Administrator | Read another user's pots or allocations | Any admin select of `public.pots` or `public.pot_allocations` | Denied; there is no administrator select policy |

## 5. Enforcement

- RLS is enabled on `public.pots` and `public.pot_allocations`.
- Table grants are revoked from `anon` and `public`.
- Authenticated users have select, insert, update and delete grants together with owner-only policies.
- Allocation limits, archived-pot refusal and correction recalculation are enforced in `packages/data`.
- Client-side checks are not a security control.
- UI code must call `packages/data`, not Supabase directly.

## 6. Verification status

- Migration contents are covered by Jest tests that do not need a live Supabase project.
- Helper and operation tests cover integer pence, allocation totals, unauthenticated rejection and missing pot names.
- Live checks on 22 December 2026: RLS is enabled on both tables. A signed-in user created Holiday with a £50.00 target, recorded £1.29, allocated £0.50, saw £0.79 unallocated, and was refused a further £1.00 allocation. The pot was renamed to Holiday fund. A second pot, Treats, received the £0.50 allocation by move. Copy did not claim that Unspent holds money.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Documented the allowed and denied access paths for the implemented pots domain. |
| 0.2 | 22 December 2026 | Recorded that an administrator cannot read another user's pots or allocations. |
