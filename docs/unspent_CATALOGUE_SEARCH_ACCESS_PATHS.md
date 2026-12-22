# Unspent Catalogue Search Access Paths

**Version:** 0.2  
**Date:** 22 December 2026  
**Status:** Documents the allowed and denied access paths for the implemented catalogue search domain. Search reads the published Unspent catalogue and the signed-in user's custom items. Consumer client apps must not write shared catalogue data. An authorised administrator may write catalogue items through the admin portal. Client apps must not call Supabase or Open Food Facts directly.

## 1. Sources

- [unspent_CATALOGUE_SEARCH_DOMAIN.md](unspent_CATALOGUE_SEARCH_DOMAIN.md) sections 5 and 8
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-F15`, `US-N05`, `US-N07`
- [unspent_CATALOGUE_ACCESS_PATHS.md](unspent_CATALOGUE_ACCESS_PATHS.md)
- `supabase/migrations/20261222180000_create_catalogue_tables.sql`
- `supabase/migrations/20261222180100_catalogue_rls.sql`
- `supabase/migrations/20261222190000_create_published_catalogue.sql`
- `supabase/migrations/20261222190100_published_catalogue_rls.sql`

## 2. Identity

- Identity comes from Supabase Auth `auth.uid()`.
- Published catalogue rows are shared reference data. Signed-in users may read published items.
- Custom items remain owner-only under existing RLS.
- Client apps use the public anon key only. Service-role keys must not be used in client code.
- No alias table was added. Alias matching waits until alias values are supplied.
- Search does not use a live Open Food Facts query.

## 3. Allowed paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Authenticated user | Read published catalogue items for search | `select` on `public.catalogue_items` where `status = 'published'` | Rows returned |
| Authenticated owner | Read own custom items for search | `select` on `public.custom_items` where `user_id = auth.uid()` | Rows returned |
| Data-access layer | Catalogue search | `packages/data` `catalogueSearch.searchCatalogue` using the public client | Matching items or a clear failure |
| Data-access layer | Full published catalogue read | `packages/data` `publishedCatalogue.listAllPublishedItems` using the public client | Published items or a clear failure |

## 4. Denied paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Signed-out user | Search the catalogue | `catalogueSearch.searchCatalogue` without a user ID | Denied with `Sign in to use your catalogue.` |
| Signed-out user | Read published catalogue items | `select` on `public.catalogue_items` as `anon` | Denied |
| Signed-out user | Read custom items | `select` on `public.custom_items` as `anon` | Denied |
| Authenticated user A | Read user B's custom items | `select` where `user_id` is not `auth.uid()` | Denied; no row returned |
| Authenticated consumer | Write shared catalogue data | `insert`, `update` or `delete` on `public.catalogue_items` | Denied |
| Client app | Direct Supabase or Open Food Facts call from UI | UI importing `@supabase/supabase-js` or calling Open Food Facts | Not permitted |
| Client app | Service-role access | Reading or logging a service-role key | Not permitted |

## 5. Enforcement

- RLS remains enabled on `public.catalogue_items` and `public.custom_items`.
- Authenticated users may `select` published catalogue items. Authenticated users have insert and update grants on `public.catalogue_items`. RLS allows those writes only when `is_admin()` is true. Search still reads published items only.
- Custom-item reads remain owner-only.
- UI code must call `packages/data`, not Supabase or Open Food Facts directly.
- Client-side checks are not a security control.
- No schema change was required for this first search implementation. Later admin portal migrations added catalogue insert and update grants, restricted by RLS.

## 6. Verification status

- Mocked data-access tests cover signed-out rejection, signed-in published catalogue search, custom-item search and a full published catalogue read.
- Search helpers cover substring matching, ignored case, spaces and punctuation, category metadata, custom labels, alphabetical order and missing alias handling.
- Live checks on 22 December 2026: a signed-in user searched `kit`, `att`, `KIT KAT`, `kit-kat`, `choc`, `shop` and `sna`; saw `enter search string` after clearing the field and `no matches` for `zzz`; opened KitKat 4 Finger without recording an event; and could still browse snacks. The temporary test user was removed afterwards.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Documented the allowed and denied access paths for implemented Unspent catalogue search. |
| 0.2 | 22 December 2026 | Recorded that authenticated catalogue insert and update grants exist, and that RLS still denies consumer writes. Search continues to read published items only. |
