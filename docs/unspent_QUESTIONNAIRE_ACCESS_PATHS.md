# Unspent Questionnaire Access Paths

**Version:** 0.1  
**Date:** 22 December 2026  
**Status:** Documents the allowed and denied access paths for the implemented questionnaire domain. Questionnaire answers belong to the authenticated user. Client apps must not call Supabase directly.

## 1. Sources

- [unspent_QUESTIONNAIRE_DOMAIN.md](unspent_QUESTIONNAIRE_DOMAIN.md) sections 5.3, 5.4 and 8
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) questionnaire decisions and `US-D04`
- `supabase/migrations/20261222194000_create_questionnaire_responses.sql`
- `supabase/migrations/20261222194100_questionnaire_responses_rls.sql`

## 2. Identity

- Identity comes from Supabase Auth `auth.uid()`.
- Questionnaire answers use `user_id` equal to the authenticated user ID.
- Client apps use the public anon key only. Service-role keys must not be used in client code.
- Immediate account deletion removes the user's questionnaire answers through the foreign key to `auth.users`.

## 3. Allowed paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Authenticated owner | Read own questionnaire answers | `select` on `public.questionnaire_responses` where `user_id = auth.uid()` | Row returned |
| Authenticated owner | Save progress, dismiss or complete | `insert` or `update` on `public.questionnaire_responses` with `user_id = auth.uid()` | Row saved |
| Authenticated owner | Create starting favourites after confirmation | `packages/data` questionnaire seeding using published catalogue items and `public.favourites` | Favourites saved |
| Data-access layer | Questionnaire operations | `packages/data` questionnaire helpers using the public client | Success or a clear failure |

## 4. Denied paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Signed-out user | Read any questionnaire answers | `select` on `public.questionnaire_responses` as `anon` | Denied |
| Signed-out user | Write any questionnaire answers | `insert`, `update` or `delete` as `anon` | Denied |
| Authenticated user A | Read user B's questionnaire answers | `select` where `user_id` is not `auth.uid()` | Denied; no row returned |
| Authenticated user A | Write user B's questionnaire answers | `insert`, `update` or `delete` where `user_id` is not `auth.uid()` | Denied |
| Authenticated owner | Create starting favourites without confirmation | `seedStartingFavourites` with `confirmSeed = false` | Refused |
| Client app | Direct Supabase call from UI | UI importing `@supabase/supabase-js` | Not permitted |
| Client app | Service-role access | Reading or logging a service-role key | Not permitted |

## 5. Enforcement

- RLS is enabled on `public.questionnaire_responses`.
- Table grants are revoked from `anon` and `public`.
- Authenticated users have select, insert, update and delete grants together with owner-only policies.
- Starting favourites are created only after questionnaire confirmation.
- Starting pots are created only after questionnaire confirmation, now that the pots domain is implemented. Starting recurring opportunities are not created automatically, because questionnaire frequencies do not map onto daily, weekly or monthly schedules without a confirmed rule. The user can create a recurring opportunity after choosing a due day and time.
- Client-side checks are not a security control.
- UI code must call `packages/data`, not Supabase directly.

## 6. Verification status

- Migration contents are covered by Jest tests that do not need a live Supabase project.
- Mocked and helper tests cover unanswered states, skip/resume gating, confirmation-gated seeding and unauthenticated rejection.
- Live checks on 22 December 2026: RLS is enabled. A signed-in user saw the questionnaire on first launch, skipped unanswered questions, completed the questionnaire, confirmed starting favourites, and received KitKat 4 Finger as a snack favourite. Unanswered weekly aim stayed unanswered. No recorded event was created. Catalogue browsing still worked afterwards.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Documented the allowed and denied access paths for the implemented questionnaire domain. |
