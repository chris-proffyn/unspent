# Unspent Admin Portal Access Paths

**Version:** 0.6  
**Date:** 22 December 2026  
**Status:** Access paths for the implemented admin portal domain. Coding was authorised on 22 December 2026. Client apps must not call Supabase directly.

## 1. Sources

- [unspent_ADMIN_PORTAL_DOMAIN.md](unspent_ADMIN_PORTAL_DOMAIN.md) sections 5, 6 and 8
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-D11`, `US-N05`
- [unspent_CATALOGUE_ACCESS_PATHS.md](unspent_CATALOGUE_ACCESS_PATHS.md)
- [unspent_QUESTIONNAIRE_ACCESS_PATHS.md](unspent_QUESTIONNAIRE_ACCESS_PATHS.md)
- [unspent_AUTHENTICATION_ACCESS_PATHS.md](unspent_AUTHENTICATION_ACCESS_PATHS.md)
- `supabase/migrations/20261222190000_create_published_catalogue.sql`
- `supabase/migrations/20261222190100_published_catalogue_rls.sql`
- `supabase/migrations/20261222194000_create_questionnaire_responses.sql`
- `supabase/migrations/20261222194100_questionnaire_responses_rls.sql`

## 2. Identity

- Identity comes from Supabase Auth `auth.uid()`.
- Administrator authorisation is a role check against the authenticated user. The first administrator is seeded outside the portal. An existing administrator can grant and revoke later administrators.
- Client apps use the public anon key only. Service-role keys must not be used in client code.
- Consumer catalogue reads remain limited to published items.
- Questionnaire answers remain owner-only.

## 3. Allowed paths

These paths follow the approved specification. The schema is applied on the development project.

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Authorised administrator | Sign in to the admin portal | Supabase Auth through `packages/data` | Session created |
| Authorised administrator | View, search or filter users | Approved admin user-support read | Support metadata returned |
| Authorised administrator | Disable or enable an account | Approved admin account-status write, after confirmation | Disable flag stored or cleared, sign-in blocked or restored, data kept, action audited |
| Authorised administrator | Grant or revoke administrator access | Approved admin role write | Administrator role granted or revoked and audited |
| Authorised administrator | Read high-level counts | Approved admin visibility read | Counts returned or a clear failure |
| Authorised administrator | Maintain catalogue items and prices | Approved admin catalogue editor or import write against published items | Published catalogue row saved and audited |
| Authorised administrator | Maintain questionnaire definition | Approved admin questionnaire-definition write | Definition saved and audited |
| Authorised administrator | Read audit records | Approved admin audit read | Audit rows returned |
| Authenticated consumer | Read published catalogue items | Existing published catalogue select | Published rows returned |
| Authenticated consumer | Read the maintained questionnaire definition | Approved questionnaire-definition read | Maintained definition returned |
| Disabled user | Sign in | Auth or session check against the disable flag | Denied |
| Authenticated owner | Read or write own questionnaire answers | Existing owner-only questionnaire policies | Own answers returned or saved |

## 4. Denied paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Signed-out user | Open admin operations | Admin helper without a user ID | Denied |
| Authenticated consumer | Open admin operations | Admin helper without an administrator role | Denied |
| Authenticated consumer | Write shared catalogue data | `insert`, `update` or `delete` on `public.catalogue_items` | Denied |
| Authenticated user A | Read user B's questionnaire answers | `select` where `user_id` is not `auth.uid()` | Denied; no row returned |
| Administrator | Read another user's recorded events, pots or questionnaire answers | Any support read of those records | Denied |
| Administrator | Restore access when the account email is lost | Any recovery write | Denied |
| Client app | Direct Supabase call from UI | UI importing `@supabase/supabase-js` | Not permitted |
| Client app | Service-role access | Reading or logging a service-role key | Not permitted |

## 5. Enforcement

- RLS remains enabled on user-facing tables.
- Administrator writes are added as explicit policies. They do not replace consumer owner-only policies.
- Client-side checks are not a security control.
- UI code must call `packages/data`, not Supabase directly.
- Schema changes go through migrations. The admin migrations are applied.
- Authenticated users have catalogue insert and update grants. RLS still allows those writes only when `is_admin()` is true.
- Consumer catalogue reads still require `status = 'published'`. An administrator can also select retired items.

## 6. Verification status

- Migration contents are covered by Jest tests that do not need a live Supabase project.
- Mocked data-access tests cover unauthenticated rejection, consumer rejection, missing catalogue prices and invented questionnaire keys.
- Live checks on 22 December 2026: RLS is enabled. `anon` cannot read admin roles, catalogue items or the questionnaire definition. A signed-in non-administrator can read published catalogue items and the questionnaire definition, and cannot write shared catalogue data, update the definition, read admin roles or audit records, or call `admin_system_counts()`. Recorded events, pots and questionnaire answers have owner-only policies and no administrator select policy. The first administrator was seeded outside the portal.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Drafted the proposed allowed and denied access paths for the admin portal domain. |
| 0.2 | 22 December 2026 | Recorded owner decisions for questionnaire-definition maintenance, catalogue editor plus import, and direct published-item edits. |
| 0.3 | 22 December 2026 | Recorded owner approval of admin portal scope and the remaining review decisions for role grant and revoke, disable, and questionnaire-definition reads. |
| 0.4 | 22 December 2026 | Product owner approved the admin portal domain specification. Coding is not authorised. |
| 0.5 | 22 December 2026 | Product owner authorised admin portal coding. |
| 0.6 | 22 December 2026 | Recorded live admin access checks after the schema was applied. |
