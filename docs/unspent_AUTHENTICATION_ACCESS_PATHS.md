# Unspent Authentication Access Paths

**Version:** 0.2  
**Date:** 22 December 2026  
**Status:** Documents the allowed and denied access paths for the approved authentication domain. Live RLS checks passed on the development Supabase project on 22 December 2026.

## 1. Sources

- [unspent_AUTHENTICATION_DOMAIN.md](unspent_AUTHENTICATION_DOMAIN.md) sections 5.2 and 8
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-F01`, `US-N05`
- `supabase/migrations/20261222163300_create_profiles.sql`
- `supabase/migrations/20261222163400_profiles_rls.sql`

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

## 4. Denied paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Signed-out user | Read any workspace | `select` on `public.profiles` as `anon` | Denied |
| Signed-out user | Write any workspace | `insert`, `update` or `delete` as `anon` | Denied |
| Authenticated user A | Read user B's workspace | `select` where `id` is not `auth.uid()` | Denied; no row returned |
| Authenticated user A | Write user B's workspace | `insert`, `update` or `delete` where `id` is not `auth.uid()` | Denied |
| Client app | Direct Supabase call from UI | UI importing `@supabase/supabase-js` | Not permitted |
| Client app | Service-role access | Reading or logging a service-role key | Not permitted |

## 5. Enforcement

- RLS is enabled on `public.profiles`.
- Table grants are revoked from `anon` and `public`.
- Authenticated grants exist only together with owner-only policies.
- Client-side checks are not a security control.
- UI code must call `packages/data`, not Supabase directly.

## 6. Verification status

- Migration contents are covered by Jest tests that do not need a live Supabase project.
- Live checks on 22 December 2026: signed-out `select` and `insert` were denied; an authenticated owner could create, read, update and delete their own profile; the same user could not read, insert, update or delete another user's profile. Temporary test users were removed afterwards.
