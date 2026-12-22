# Unspent Catalogue Access Paths

**Version:** 0.5  
**Date:** 22 December 2026  
**Status:** Documents the allowed and denied access paths for the implemented Unspent-owned catalogue. Signed-in users may read the published catalogue, including for search. Consumer client apps must not write shared catalogue data. An authorised administrator may write catalogue items through the admin portal.

## 1. Sources

- [unspent_CATALOGUE_DOMAIN.md](unspent_CATALOGUE_DOMAIN.md) sections 5.3, 5.4 and 8
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-F12`, `US-F13`, `US-F14`, `US-F15`, `US-N05`
- [unspent_CATALOGUE_SEARCH_ACCESS_PATHS.md](unspent_CATALOGUE_SEARCH_ACCESS_PATHS.md)
- `supabase/migrations/20261222180000_create_catalogue_tables.sql`
- `supabase/migrations/20261222180100_catalogue_rls.sql`
- `supabase/migrations/20261222190000_create_published_catalogue.sql`
- `supabase/migrations/20261222190100_published_catalogue_rls.sql`
- `supabase/migrations/20261222210000_create_admin_portal.sql`
- `supabase/migrations/20261222210100_admin_portal_rls.sql`
- [unspent_ADMIN_PORTAL_ACCESS_PATHS.md](unspent_ADMIN_PORTAL_ACCESS_PATHS.md)

## 2. Identity

- Identity comes from Supabase Auth `auth.uid()`.
- User-owned catalogue rows use `user_id` equal to the authenticated user ID.
- Client apps use the public anon key only. Service-role keys must not be used in client code.
- The published Unspent catalogue is read from Supabase by signed-in users.
- Open Prices is not fetched in the user journey. Unspent never writes Open Prices data.

## 3. Allowed paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Authenticated owner | Read own price overrides | `select` on `public.user_price_overrides` where `user_id = auth.uid()` | Rows returned |
| Authenticated owner | Save own price override | `insert` or `update` on `public.user_price_overrides` with `user_id = auth.uid()` | Row saved |
| Authenticated owner | Read own favourites | `select` on `public.favourites` where `user_id = auth.uid()` | Rows returned |
| Authenticated owner | Save or remove own favourite | `insert` or `delete` on `public.favourites` where `user_id = auth.uid()` | Favourite saved or removed |
| Authenticated owner | Read own custom items | `select` on `public.custom_items` where `user_id = auth.uid()` | Rows returned |
| Authenticated owner | Create own custom item | `insert` on `public.custom_items` with `user_id = auth.uid()` | Row created |
| Authenticated user | Read published catalogue items | `select` on `public.catalogue_items` where `status = 'published'` | Rows returned |
| Data-access layer | Catalogue operations | `packages/data` catalogue helpers using the public client | Success or a clear failure |
| Data-access layer | Published catalogue reads | `packages/data` published catalogue helpers using the public client | Catalogue items or a clear failure |
| Authenticated user | Search published catalogue items | `select` on `public.catalogue_items` where `status = 'published'`, through `packages/data` catalogue search | Matching published items returned |
| Data-access layer | Catalogue search | `packages/data` catalogue search helpers using the public client | Matching items or a clear failure |
| Authorised administrator | Read published and retired catalogue items | `select` on `public.catalogue_items` when `is_admin()` is true | Rows returned |
| Authorised administrator | Add, update or retire a catalogue item | `insert` or `update` on `public.catalogue_items` when `is_admin()` is true, through `packages/data` admin helpers | Row saved |

## 4. Denied paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Signed-out user | Read any catalogue record | `select` on catalogue tables as `anon` | Denied |
| Signed-out user | Write any catalogue record | `insert`, `update` or `delete` as `anon` | Denied |
| Authenticated user A | Read user B's catalogue records | `select` where `user_id` is not `auth.uid()` | Denied; no row returned |
| Authenticated user A | Write user B's catalogue records | `insert`, `update` or `delete` where `user_id` is not `auth.uid()` | Denied |
| Client app | Direct Supabase or source API call from UI | UI importing `@supabase/supabase-js` or calling Open Prices | Not permitted |
| Authenticated consumer | Write shared catalogue data | `insert`, `update` or `delete` on `public.catalogue_items` | Denied |
| Authenticated consumer | Read a retired catalogue item | `select` on `public.catalogue_items` where `status = 'retired'` | Denied; no row returned |
| Client app | Service-role or source credential access | Reading or logging a service-role key or source token | Not permitted |
| Unspent | Write Open Prices data | `POST`, `PATCH` or `DELETE` to Open Prices | Not permitted |

## 5. Enforcement

- RLS is enabled on `public.user_price_overrides`, `public.favourites`, `public.custom_items` and `public.catalogue_items`.
- Table grants are revoked from `anon` and `public`.
- Authenticated grants on user-owned tables exist only together with owner-only policies.
- Authenticated users may `select` published catalogue items. Authenticated users have insert and update grants on `public.catalogue_items`. RLS allows those writes only when `is_admin()` is true.
- Consumer catalogue reads still require `status = 'published'`. An administrator can also select retired items.
- Client-side checks are not a security control.
- UI code must call `packages/data`, not Supabase or external catalogue APIs directly.

## 6. Verification status

- Migration contents are covered by Jest tests that do not need a live Supabase project.
- Mocked data-access tests cover signed-out rejection and owner catalogue operations.
- Live checks on 22 December 2026: signed-out `select` and `insert` were denied; an authenticated owner could create and read their own favourite, price override and custom item; another authenticated user could not read those rows or insert as the owner. Temporary test users were removed afterwards.
- Live checks on 22 December 2026 after the Unspent catalogue migration: `public.catalogue_items` contains 185 published items across 9 categories, including KitKat 4 Finger. RLS is enabled. `anon` cannot select. A signed-in consumer can select published items. A signed-in user could browse snacks and travel items, see street prices and comparisons, and save a favourite. The temporary test user was removed afterwards. After the admin portal migrations, authenticated users have insert and update grants, and RLS still denies those writes unless `is_admin()` is true.
- Live catalogue search checks on 22 December 2026 are recorded in [unspent_CATALOGUE_SEARCH_ACCESS_PATHS.md](unspent_CATALOGUE_SEARCH_ACCESS_PATHS.md).
- Live admin catalogue checks on 22 December 2026: a signed-in non-administrator could read the 185 published items, could not read retired items, and could not insert or update a catalogue item. The seeded administrator could read catalogue items. Consumer catalogue helpers still filter `status = 'published'`.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Documented the allowed and denied access paths for the implemented source-led catalogue. |
| 0.2 | 22 December 2026 | Recorded that these access paths describe the current implementation. The catalogue direction changed to an Unspent-owned catalogue. Migration is not authorised. |
| 0.3 | 22 December 2026 | Recorded the published Unspent catalogue access paths: signed-in read, no client writes to shared catalogue data, and no Open Prices fetch in the user journey. |
| 0.4 | 22 December 2026 | Recorded signed-in published catalogue reads used by catalogue search. |
| 0.5 | 22 December 2026 | Recorded administrator catalogue writes restricted by RLS, and that consumer apps still cannot write shared catalogue data. |
