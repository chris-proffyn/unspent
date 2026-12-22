# Unspent Dashboard Access Paths

**Version:** 0.1  
**Date:** 22 December 2026  
**Status:** Documents the allowed and denied access paths for the implemented dashboard domain. Totals are calculated from the authenticated user's recorded events and allocations. Client apps must not call Supabase directly.

## 1. Sources

- [unspent_DASHBOARD_DOMAIN.md](unspent_DASHBOARD_DOMAIN.md) sections 5 and 8
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-F40`, `US-F41`, `US-F42`, `US-D06`
- `public.recorded_events` and `public.pot_allocations`

## 2. Identity

- Identity comes from Supabase Auth `auth.uid()`.
- Dashboard reads use the authenticated user's recorded events and allocations.
- Client apps use the public anon key only. Service-role keys must not be used in client code.
- Immediate account deletion removes the user's recorded events and allocations, so dashboard totals cannot remain.
- No stored aggregate table is used.

## 3. Allowed paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Authenticated owner | Read own recorded events | `select` on `public.recorded_events` where `user_id = auth.uid()` | Rows returned |
| Authenticated owner | Read own allocations | `select` on `public.pot_allocations` where `user_id = auth.uid()` | Rows returned |
| Data-access layer | Dashboard totals | `packages/data` dashboard helpers using the public client | Success or a clear failure |

## 4. Denied paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Signed-out user | Read any totals source rows | `select` as `anon` | Denied |
| Authenticated user A | Read user B's events or allocations | `select` where `user_id` is not `auth.uid()` | Denied; no row returned |
| Client app | Direct Supabase call from UI | UI importing `@supabase/supabase-js` | Not permitted |
| Client app | Service-role access | Reading or logging a service-role key | Not permitted |

## 5. Enforcement

- RLS remains enabled on `public.recorded_events` and `public.pot_allocations`.
- Dashboard totals are derived. They are not a second store of unspent amounts.
- A failed load returns a clear error. The UI does not show a misleading zero.
- Client-side checks are not a security control.
- UI code must call `packages/data`, not Supabase directly.

## 6. Verification status

- Jest tests cover Monday week start, distinct recorded and allocated totals, correction recalculation, unauthenticated rejection and load failure.
- Live checks on 22 December 2026: a signed-in user saw recorded totals of £1.29 and allocated totals of £0.50 for today, this week, this month and lifetime. Copy did not claim that Unspent holds money.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Documented the allowed and denied access paths for the implemented dashboard domain. |
