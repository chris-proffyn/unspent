# Unspent Authentication Access Paths

**Version:** 0.3  
**Date:** 22 December 2026  
**Status:** Documents the allowed and denied access paths for the approved authentication domain. Live RLS checks passed on the development Supabase project on 22 December 2026. A disabled account cannot sign in.

## 1. Sources

- [unspent_AUTHENTICATION_DOMAIN.md](unspent_AUTHENTICATION_DOMAIN.md) sections 5.2 and 8
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-F01`, `US-N05`
- `supabase/migrations/20261222163300_create_profiles.sql`
- `supabase/migrations/20261222163400_profiles_rls.sql`
- `supabase/migrations/20261222210000_create_admin_portal.sql`
- `supabase/migrations/20261222210100_admin_portal_rls.sql`
- [unspent_ADMIN_PORTAL_ACCESS_PATHS.md](unspent_ADMIN_PORTAL_ACCESS_PATHS.md)

## 2. Identity

- Identity comes from Supabase Auth `auth.uid()`.
- `public.profiles.id` is the authenticated user ID.
- Client apps use the public anon key only. Service-role keys must not be used in client code.

## 3. Allowed paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Authenticated owner | Read own workspace | `select` on `public.profiles` where `id = auth.uid()` | Row returned |
| Authenticated owner | Create own workspace | `insert` on `public.profiles` with `id = auth.uid()` | Row created |
| Authenticated owner | Update own workspace | `update` on `public.profiles` where `id = auth.uid()` | Row updated |
| Authenticated owner | Delete own workspace row | `delete` on `public.profiles` where `id = auth.uid()` | Row removed |
| Data-access layer | Auth operations | `packages/data` auth helpers using the public client | Success or a clear failure |
| Authorised administrator | Read support metadata | `select` on `public.profiles` when `is_admin()` is true | Profile rows returned |
| Authorised administrator | Disable or enable an account | `update` of `disabled_at` on `public.profiles` when `is_admin()` is true | Disable flag stored or cleared |

## 4. Denied paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Signed-out user | Read any workspace | `select` on `public.profiles` as `anon` | Denied |
| Signed-out user | Write any workspace | `insert`, `update` or `delete` as `anon` | Denied |
| Authenticated consumer A | Read user B's workspace | `select` where `id` is not `auth.uid()` | Denied; no row returned |
| Authenticated consumer A | Write user B's workspace | `insert`, `update` or `delete` where `id` is not `auth.uid()` | Denied |
| Client app | Direct Supabase call from UI | UI importing `@supabase/supabase-js` | Not permitted |
| Client app | Service-role access | Reading or logging a service-role key | Not permitted |
| Disabled user | Sign in or restore a session | Auth or session check against `profiles.disabled_at` | Denied; the session is signed out |
| Authenticated consumer | Clear their own disable flag | `update` of `profiles.disabled_at` | Denied by `protect_account_disable()` |

## 5. Enforcement

- RLS is enabled on `public.profiles`.
- Table grants are revoked from `anon` and `public`.
- Authenticated owner grants exist together with owner-only policies. Administrator select and update policies were added for support metadata and the disable flag.
- A non-administrator cannot change `disabled_at`.
- Sign-in and session restore reject a disabled account and sign that session out.
- Client-side checks are not a security control.
- UI code must call `packages/data`, not Supabase directly.

## 6. Verification status

- Migration contents are covered by Jest tests that do not need a live Supabase project.
- Live checks on 22 December 2026: signed-out `select` and `insert` were denied; an authenticated owner could create, read, update and delete their own profile; the same user could not read, insert, update or delete another user's profile. Temporary test users were removed afterwards.
- Live admin checks on 22 December 2026: the seeded administrator could read profile rows. The development account is not disabled. Jest covers disabled sign-in rejection.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Documented the allowed and denied access paths for the authentication domain. |
| 0.2 | 22 December 2026 | Recorded live RLS checks on the development Supabase project. |
| 0.3 | 22 December 2026 | Recorded the disable flag, administrator support reads, and that a disabled account cannot sign in. |
