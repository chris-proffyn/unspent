# Unspent Admin Portal Domain

**Version:** 0.5  
**Date:** 22 December 2026  
**Status:** Approved by the product owner on 22 December 2026. The section 6 implementation details are accepted. Confirmed constraints and review decisions are recorded. Admin portal coding was authorised on 22 December 2026.

## 1. Purpose

This document specifies the Unspent admin portal. The portal is an operational tool for authorised administrators. It is separate from the consumer iOS and Android app.

It records confirmed product inputs, RSD engineering constraints and the owner's review decisions. Deferred items such as MFA remain deferred.

## 2. Sources

Read with:

- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md): approved V1 baseline, sections 3.3, 7 and 9, including `US-D11`.
- [unspent_PRODUCT_DESCRIPTION.md](unspent_PRODUCT_DESCRIPTION.md): product intent and no-custody constraint.
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md): approved identity and copy constraints. Personality and application UI typography remain proposed.
- [unspent_AUTHENTICATION_DOMAIN.md](unspent_AUTHENTICATION_DOMAIN.md): authenticated workspace, account disable and locked-out support.
- [unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md](unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md): Unspent-owned catalogue, prices, import and maintenance.
- [unspent_USER_PROFILE_QUESTIONNAIRE.md](unspent_USER_PROFILE_QUESTIONNAIRE.md) and [unspent_QUESTIONNAIRE_DOMAIN.md](unspent_QUESTIONNAIRE_DOMAIN.md): approved questionnaire content and stored answers.
- [unspent_CATALOGUE_SEARCH_DOMAIN.md](unspent_CATALOGUE_SEARCH_DOMAIN.md): search rules. Alias matching waits until alias values are supplied.
- [unspent_PROJECT_STATUS_TRACKER.md](unspent_PROJECT_STATUS_TRACKER.md): current permitted work.
- [RSD_ADMIN_PORTAL_GUIDE.md](RSD_ADMIN_PORTAL_GUIDE.md) and [RSD_SYSTEM_ARCHITECTURE.md](RSD_SYSTEM_ARCHITECTURE.md) section 7.
- Root `.cursorrules`, `AGENTS.md`, and the RSD architecture, UX, data, testing and development guides.

## 3. Scope

### 3.1 In scope

On 22 December 2026 the owner approved this admin portal scope:

- A separate web admin portal for authorised administrators.
- Standard RSD admin capabilities that apply to Unspent: user management, system visibility, and limited configuration where approved.
- Unspent-specific maintenance of the pricing catalogue.
- Unspent-specific maintenance of the user-profile questionnaire.
- Audit of admin actions.
- Data access through `packages/data`. UI code must not call Supabase directly.
- Role-based access enforced in the database.

### 3.2 Deferred

- Plus, bank-account connection and intra-bank transfers. Those are V2.
- Alias values for catalogue search. Alias matching waits until alias values are supplied.
- Open Food Facts matching and imagery. The first catalogue implementation uses category icons.
- Motivational questionnaire preferences. Owner decision 5 deferred those.
- Password-reset completion in the consumer app. That remains on hold.

### 3.3 Out of scope

- Consumer catalogue browsing, recording, pots, dashboard, recurrence and encouragement screens.
- A consumer web app.
- Viewing or editing another user's recorded events, pots, allocations, favourites, standing prices or questionnaire answers, unless a later owner decision adds that support path.
- Restoring access when the account email is lost.
- Raw database access or a SQL console.
- Service-role keys in client code.
- Inventing catalogue prices, alias values, questionnaire questions or quiet-time rules.

## 4. Confirmed inputs and constraints

| Source | Constraint |
|---|---|
| Requirements 3.3 | On 22 December 2026 the owner approved the admin portal scope recorded in section 3.1. |
| `US-D11` | An admin user supports locked-out accounts and can disable an account, but cannot restore access if the account email is lost. Users see their data through the normal product UI only. There is no extra data-viewing screen and no download or export. |
| Authentication domain | Admin portal user management belongs to this approved domain. Admin cannot restore access when the account email is lost. |
| Pricing catalogue specification 1.3 and 9 | Unspent owns the catalogue. The published catalogue is stored in Supabase. Client apps must not write shared catalogue data. Catalogue maintenance uses controlled imports. Section 9 describes create, amend, review, publish, archive and refresh. That section also said an administrator portal was not required for the first catalogue work. |
| Catalogue runtime | `public.catalogue_items` currently stores published items only. Authenticated users may select published rows. Client apps cannot write shared catalogue data. |
| Questionnaire | The approved questionnaire is Q1 to Q6 in `unspent_USER_PROFILE_QUESTIONNAIRE.md`. Answers are stored in `public.questionnaire_responses` and are owner-only. The current app reads questionnaire content from `packages/data` constants. |
| Catalogue search | Search uses the Unspent catalogue. Alias matching waits until alias values are supplied. Cursor must not invent aliases. |
| RSD admin guide | Admin is high-risk. Least privilege, confirmation of destructive actions, auditability, web-first delivery, same Supabase backend, no raw database manipulation. |
| RSD data rules | UI must not call Supabase directly. RLS is required. Service-role keys must never be used in client code. Schema changes must be migrations. |
| Brand | Use the approved name, tagline, palette and logo artwork. Admin UX prioritises clarity over brand expression. Do not use uncorrected tagline lockups. |
| Product description | Unspent never holds customer funds. Admin copy must not imply that it does. |

## 5. Required behaviour

These behaviours follow confirmed requirements, the RSD admin baseline and the owner's 22 December 2026 admin portal decisions.

### 5.1 Access

1. The admin portal is separate from the consumer app.
2. An administrator signs in with Supabase Auth. Shared or backdoor admin accounts are not used.
3. Only an authorised administrator can open admin screens or call admin operations.
4. A signed-in consumer cannot use admin operations.
5. Authorisation is enforced in the database, not only in the UI.
6. On 22 December 2026 the owner deferred MFA. The first admin portal uses the existing email-and-password sign-in.
7. The first administrator is seeded outside the portal. An existing administrator can later grant and revoke other administrators.

### 5.2 User management

1. An administrator can view users, search and filter users, and view the account metadata needed for support.
2. An administrator can disable and enable an account.
3. Disable and enable require confirmation.
4. On 22 December 2026 the owner decided that disable stores a disable flag. A disabled user cannot sign in. Their data is kept. An administrator can enable the account again.
5. There is no silent account deletion.
6. An administrator cannot restore access when the account email is lost.
7. User management does not open that user's recorded events, pots, allocations or questionnaire answers.
8. An existing administrator can grant and revoke administrator access for another user.

### 5.3 Content moderation

1. The RSD admin baseline includes content moderation where user-generated content exists.
2. Unspent V1 has no public feed, comments or reported-content workflow.
3. This specification does not add a moderation queue. If the owner later adds user-generated public content, moderation can be specified then.

### 5.4 System visibility

1. On 22 December 2026 the owner confirmed these high-level counts: registered accounts, disabled accounts, published catalogue items, questionnaire completion states and recent admin actions.
2. Visibility is for situational awareness. It is not a second consumer dashboard.
3. Raw logs, secrets and another user's financial records are not shown.
4. A failed load shows a clear error. It does not show a misleading zero.

### 5.5 Configuration

1. The RSD admin baseline allows feature flags and limited runtime configuration where appropriate.
2. Unspent has no approved feature-flag set.
3. This specification does not add feature flags. Catalogue and questionnaire maintenance are the approved configuration surfaces.

### 5.6 Pricing catalogue maintenance

1. An authorised administrator can maintain the Unspent pricing catalogue.
2. Maintenance covers the published catalogue fields already used by the app: item code, category, subcategory, display name, comparison unit, street and alternative prices and provenance, comparison type, notes, display order, currency and status.
3. Money is stored as integer pence. A missing price stays missing. It is not stored as zero.
4. Currency remains GBP.
5. Categories remain the approved nine spending categories.
6. An administrator can add a common item, update an existing item, and retire an item. A retired item remains resolvable for historical records.
7. Catalogue changes must not rewrite a user's confirmed recorded events, standing prices or configured recurring amounts.
8. Client consumer apps still cannot write shared catalogue data.
9. On 22 December 2026 the owner decided that catalogue maintenance includes an item editor and controlled file or workbook import. Import validation follows the approved pricing catalogue specification: stable item codes, no duplicate codes, missing prices stay missing, and derived pack or unit values are recalculated.
10. On 22 December 2026 the owner decided that catalogue changes edit published items directly. A separate draft-and-publish step is not used.
11. Alias values are not invented. Alias maintenance waits until alias values are supplied.
12. Open Prices is not fetched as the catalogue authority. Open Food Facts matching stays later work.

### 5.7 Questionnaire maintenance

1. On 22 December 2026 the owner decided that questionnaire maintenance covers the questionnaire definition only. An authorised administrator can maintain the welcome screen, questions, helper text and option lists.
2. Maintenance covers the approved welcome screen, Q1 to Q6, helper text, option lists and the subscriptions card rules already recorded.
3. Q1 remains capped at three goals. Q2 habits remain uncapped. Subscriptions remain a list of catalogue or custom names, with reduce overall subscription spend or just keep track for now.
4. The questionnaire stays optional. Unanswered questions do not block core tracking.
5. Questionnaire maintenance does not invent new questions, frequencies, weekly aims or reminder options. Those lists stay as approved unless the owner later changes them.
6. Questionnaire maintenance does not read or change a user's stored answers. Viewing stored answers is out of scope.
7. Motivational preferences stay deferred.
8. On 22 December 2026 the owner decided that the questionnaire definition is stored in the database. The consumer app reads that maintained definition.

### 5.8 Audit

1. Admin actions are auditable.
2. An audit record includes who performed the action, what changed and when.
3. Audit data is queryable by an authorised administrator.
4. Audit records do not store secrets.

### 5.9 Failures

1. Failed admin operations show a clear, actionable error.
2. Failures are not silent.
3. Logs must not include secrets or unnecessary personal data.

## 6. Implementation details

On 22 December 2026 the owner accepted these implementation details:

- Deliver the admin portal as a web surface in the existing Next.js app, separate from consumer mobile screens.
- Keep the same Supabase project and `packages/data` access layer.
- Store an admin role against the authenticated user. Do not use a shared admin login.
- Add admin RLS policies for catalogue writes, questionnaire-definition maintenance, user-support metadata and audit reads.
- Keep consumer catalogue reads limited to published items.
- Keep questionnaire answers owner-only.
- Store questionnaire definition content in the database so an administrator can maintain it and the consumer app can read the maintained definition.
- Keep money as integer pence.
- Require confirmation before disable, enable or retire actions.
- Use approved brand identity. Prefer the RSD admin layout: clear navigation, labelled fields and readable errors.
- Do not put a service-role key in the admin browser app. Any privileged Auth admin call stays on a server path.
- Use the local Next.js app for now. Host on Netlify when that is provisioned. Do not provision Netlify as part of this work.

## 7. Recorded decisions and remaining gates

The review items are resolved or explicitly deferred. Coding was authorised on 22 December 2026.

| ID | Item | Status |
|---|---|---|
| Scope | Admin portal scope | Approved on 22 December 2026. |
| Role | How an administrator is granted and revoked | The first administrator is seeded outside the portal. An existing administrator can later grant and revoke other administrators. |
| Disable | How account disable is stored and enforced | Store a disable flag. A disabled user cannot sign in. Data is kept. An administrator can enable the account again. |
| Questionnaire store | How the maintained questionnaire definition is stored and read | Store the definition in the database. The consumer app reads that maintained definition. |
| MFA | Whether admin sign-in requires MFA | Deferred. The first admin portal uses email-and-password sign-in. |
| Hosting | Where the admin web portal is hosted | Local Next.js for now. Host on Netlify when that is provisioned. |
| Metrics | Which high-level counts are shown | Registered accounts, disabled accounts, published catalogue items, questionnaire completion states and recent admin actions. |
| Spec | Specification approval | Approved on 22 December 2026. Coding was authorised on 22 December 2026. |

## 8. Data and security

Data concepts. Schema changes still go through migrations after coding is authorised:

- Admin role or equivalent authorisation record, keyed to `auth.uid()`. The first administrator is seeded outside the portal. An existing administrator can grant and revoke later administrators.
- Catalogue maintenance writes to shared catalogue data, restricted to administrators.
- Questionnaire definition records. The consumer app reads the maintained definition.
- Admin audit records, append-only where practical.
- Account-disable flag. A disabled user cannot sign in. Data is kept until the user deletes the account.
- RLS default is deny, then allow the approved admin path.
- Consumer users keep owner-only access to their own records.
- Allowed and denied access paths must both be tested.
- Schema changes go through `supabase/migrations`.
- Logs must not include secrets or unnecessary personal data.
- Immediate account deletion must still remove the user's own data.

## 9. User-facing constraints

- Web-first admin layout.
- UK English.
- Clear labels, confirmation for destructive actions and readable errors.
- Do not imply that Unspent holds money.
- Do not shame purchases or encourage skipping essential items.
- Do not expose another user's recorded amounts, pots or questionnaire answers.
- Copy must follow the approved brand guidelines. Proposed personality and tone remain proposed.
- Admin screens prioritise clarity and correctness over brand expression.

## 10. Acceptance for implementation

Implementation may begin only when:

1. The product owner approves this specification, including the accepted section 6 implementation details.
2. Blocking open items in section 7 are resolved or explicitly deferred with a safe interim rule.
3. The companion summary and implementation tasks remain consistent with the approved specification.
4. The owner authorises coding for this domain.
5. The tracker records that authorisation.

This specification is approved. Admin portal coding was authorised on 22 December 2026.

## 11. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft admin portal domain specification created for review. Confirmed `US-D11` admin constraints and the requested catalogue and questionnaire maintenance scope are recorded. Proposed details stay proposed. Open items are not invented. Admin portal coding is not authorised. |
| 0.2 | 22 December 2026 | Recorded owner decisions: questionnaire maintenance covers the definition only; catalogue maintenance includes an item editor and controlled import; catalogue changes edit published items directly. Admin portal coding is not authorised. |
| 0.3 | 22 December 2026 | Recorded owner approval of admin portal scope, acceptance of section 6, and the remaining review decisions for role grant and revoke, disable, questionnaire storage, deferred MFA, local hosting and confirmed counts. Specification approval and coding authorisation remain outstanding. |
| 0.4 | 22 December 2026 | Product owner approved the admin portal domain specification. Coding is not authorised. |
| 0.5 | 22 December 2026 | Product owner authorised admin portal coding. |
