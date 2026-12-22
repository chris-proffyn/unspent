# Unspent Authentication and Account Lifecycle Domain

**Version:** 0.8  
**Date:** 22 December 2026  
**Status:** Approved by the product owner on 22 December 2026. `US-D11` and eligibility decisions are recorded. Coding was authorised on 22 December 2026. The development Supabase project is provisioned. Open Food Facts and Open Prices are approved V1 data sources.

## 1. Purpose

This document specifies the first Unspent domain: authentication, private user workspace, account settings and account lifecycle boundaries for `US-F01` and `US-F02`.

It records confirmed product inputs, RSD engineering constraints, proposed details and open decisions. Proposed details and open decisions must not be treated as approved implementation rules.

## 2. Sources

Read with:

- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md): approved V1 baseline, sections 3, 5.1, 7 and 9.
- [unspent_PRODUCT_DESCRIPTION.md](unspent_PRODUCT_DESCRIPTION.md): product intent and no-custody constraint.
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md): approved identity and copy constraints. Personality and application UI typography remain proposed.
- [unspent_USER_PROFILE_QUESTIONNAIRE.md](unspent_USER_PROFILE_QUESTIONNAIRE.md): questionnaire is included, optional, and separate from authentication.
- [unspent_PROJECT_STATUS_TRACKER.md](unspent_PROJECT_STATUS_TRACKER.md): current permitted work.
- Root `.cursorrules`, `AGENTS.md`, and the RSD architecture, UX, data, testing and development guides.

## 3. Scope

### 3.1 In scope for this domain

- Sign-up, sign-in, sign-out and session handling using the RSD Supabase Auth baseline.
- Email verification, as required by `docs/RSD_SYSTEM_ARCHITECTURE.md` section 6.1.
- In-app password reset, as the only account-recovery method.
- Account deletion from settings, with confirmation and immediate removal.
- Privacy-notice or terms acceptance before account creation.
- Age self-declaration before account creation.
- A private user workspace so records, preferences, goals and recurring opportunities belong to one authenticated user (`US-F01`).
- Account settings access for notification preferences and data controls (`US-F02`).
- Isolation of one user's data from another user.
- Data-access through `packages/data`. UI code must not call Supabase directly.
- Mobile-first authentication and settings screens for iOS and Android. Web remains secondary.

### 3.2 Out of scope

- Catalogue, recording, recurrence, dashboard, pots, encouragement and questionnaire implementation.
- Plus, bank-account connection and intra-bank transfers. Those are V2.
- Admin portal user management. Admin disable and locked-out support are recorded operational decisions. Those journeys belong to the approved admin portal domain.
- Live Netlify provisioning. The owner will provision that later. The development Supabase project is provisioned.
- Updating the public privacy policy. That update must be in place before production launch.

## 4. Confirmed inputs and constraints

| Source | Constraint |
|---|---|
| `US-D01` | Launch assumptions: UK, GBP, 18+, and anyone interested in improving their financial management. Age is checked by self-declaration. A UK bank account holder is not required for V1. |
| `US-D11` | Confirmed on 22 December 2026: usual Supabase email-and-password authentication; in-app password reset only; immediate confirmed account deletion; normal-UI data viewing only; no download or export; privacy-policy update before production; acceptance of privacy notice or terms before account creation; Supabase and Resend as V1 processors, with Open Food Facts and Open Prices approved as V1 data sources; 6-month retention for unused account data and logs; no legal review required before V1 launch; admin support for locked-out accounts and account disable, without restoring access if the account email is lost. |
| `US-F01` / `US-F02` | Private workspace and settings access are approved V1 capabilities. This domain specification was approved on 22 December 2026. |
| Requirements 5.1 | Records and settings belong to the authenticated user. V1 tracking does not require a bank-account connection. Banking controls apply in V2. |
| Requirements 3.3 | Web is secondary. A consumer web app requires a separate scope decision. |
| RSD architecture 6.1 | Authentication uses Supabase Auth with email verification enabled. Email delivery uses Resend SMTP. No custom authentication system. |
| RSD data rules | UI must not call Supabase directly. RLS is required on user-facing tables. Service-role keys must never be used in client code. Schema changes must be migrations. |
| Questionnaire | Authentication is not a questionnaire question. The questionnaire appears after the user can use the app, according to its own approved rules. |
| Brand | Use the approved name, tagline, palette and logo artwork. Do not treat proposed personality or application UI typography as final. Do not use tagline lockups until the question-mark punctuation is updated. |

## 5. Required behaviour

### 5.1 Identity and session

1. A person can create an account and sign in through Supabase Auth.
2. Email verification is enabled by default, in line with the RSD architecture.
3. An authenticated session identifies one user. Unauthenticated users cannot read or write another user's workspace.
4. Sign-out ends the local session and returns the user to an unauthenticated state.
5. Session and auth errors are shown in clear, actionable language. Failures must not be silent.
6. Public anon keys may be used in client apps. Service-role keys must not appear in client code, logs or committed files.

### 5.2 Private workspace

1. After authentication, the user has a private workspace for personal records, preferences, goals and recurring opportunities.
2. Workspace data is associated with the authenticated user ID.
3. One user cannot access another user's records or settings.
4. Access control is enforced by RLS and the data-access layer. Client-side checks are not a security control.

### 5.3 Account settings

1. The signed-in user can open account settings.
2. Settings include notification preferences and data controls, as required by `US-F02`.
3. Notification preference behaviour that depends on recurrence rules (`US-D05`) stays open until that feature build begins.
4. Banking connection and payment settings are V2 and must not appear as V1 settings journeys.
5. Data controls follow `US-D11`: users see their data through the normal product UI, including dashboard and user profile. There is no extra data-viewing screen and no download or export. Data requests are referred to the privacy policy.
6. A signed-in user can delete their account from settings. The user must confirm and then type `confirm`. Deletion is immediate. No account data is retained afterwards.

### 5.4 Launch eligibility

1. The confirmed launch audience is 18+.
2. Age is checked by self-declaration before account creation.
3. A UK bank account holder is not required for V1. There is no bank-account-holder check in this domain.
4. V1 product features must not require connecting a bank account.

### 5.5 Recovery

1. The user can request a password reset directly in the app.
2. Password reset uses the RSD Supabase email baseline.
3. There is no other recovery method.
4. If the user cannot reach the email address on the account, the account is unrecoverable.
5. An admin user cannot restore access when the account email is lost.

### 5.6 Privacy, retention and processors

1. A user must accept the privacy notice or terms before creating an account.
2. The existing privacy policy will be updated to align with Unspent requirements and must be in place before production launch.
3. V1 processors are Supabase and Resend. Open Food Facts and Open Prices are approved V1 data sources.
4. Unused account data is kept for 6 months after last use.
5. Logs are kept for 6 months.
6. No data is retained after account deletion.
7. No legal or regulatory review is required before V1 launch. No extra UK constraints were stated.

## 6. Approved implementation details

The product owner approved this specification, including these details, on 22 December 2026.

- Use email and password as the usual Supabase Auth method, matching the RSD email-verification and password-reset baseline.
- Create a `profiles` row for each authenticated user, keyed to `auth.uid()`, with timestamps required by the data modelling guide.
- Keep authentication screens mobile-first, portrait-first, with labelled fields, 44px tap targets and readable errors.
- Use approved brand colours and the approved logo mark. Do not use uncorrected tagline lockups.
- Defer live email delivery through Resend until a development Supabase project exists.
- Keep the current web placeholder as a secondary surface. Do not expand consumer web scope in this domain.

## 7. Remaining open items

These items stay open. Cursor must not invent the missing rules. The privacy policy, `US-D12`, brand personality and development Supabase project do not block recording these eligibility decisions. Coding was authorised on 22 December 2026. Settings may reserve a place for notification preferences without inventing `US-D05` reminder behaviour.

| ID | Open item | Why it blocks this domain |
|---|---|---|
| Production | Updated Unspent privacy policy | Required before production launch, not before coding. The current Proffyn website policy is not yet the Unspent notice. |
| US-D05 | Notification preference rules | Settings can reserve a place for preferences, but reminder behaviour is not specified. |
| US-D12 | Quantitative accessibility, performance and launch criteria | Release measurement remains TBC. |
| Brand | Personality and application UI typography | Proposed only. Implementation must use approved identity and the RSD type scale. |
| Environments | Password-reset completion | The reset email can be requested, but setting a new password in the simulator remains on hold. |

Password reset is part of the RSD Supabase Auth baseline and is the only approved recovery method.

## 8. Data and security

- Identity source: Supabase Auth `auth.uid()`.
- User-owned tables use UUID keys, `created_at` / `updated_at`, and an ownership column enforceable by RLS.
- RLS default is deny, then allow the owner.
- Allowed and denied access paths must both be tested.
- Schema changes go through `supabase/migrations`.
- Logs must not include passwords, tokens, service-role keys or other secrets.
- Immediate account deletion must remove the user's account data. Soft-delete retention is not approved.
- This specification is approved. Coding was authorised on 22 December 2026.

## 9. User-facing constraints

- Mobile-first, portrait-first.
- UK English.
- Clear errors that say what happened and what the user can do next.
- Do not imply that Unspent holds money.
- Do not present V2 Plus or bank-transfer controls in V1 account settings.
- Questionnaire skip or completion must not be required to keep an authenticated session.

## 10. Acceptance for implementation

This domain specification was approved on 22 December 2026. Implementation may begin only when:

1. The companion summary and implementation tasks remain consistent with the approved specification.
2. The owner authorises coding for this domain.
3. The tracker records that authorisation.

A development Supabase project is required before live authentication, email verification, password reset and RLS can be verified. The updated Unspent privacy policy is required before production launch. Neither is required to record the `US-D11` decisions.

## 11. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft authentication and account lifecycle specification created for review. |
| 0.2 | 22 December 2026 | Product owner approved the specification. Implementation remains gated on blocking open decisions and coding authorisation. |
| 0.3 | 22 December 2026 | Recorded owner `US-D11` decisions for recovery, deletion, privacy, retention, processors, legal review and operational controls. |
| 0.4 | 22 December 2026 | Recorded age self-declaration and that a UK bank account holder is not required for V1. |
| 0.5 | 22 December 2026 | Recorded owner authorisation to begin authentication coding. |
| 0.6 | 22 December 2026 | Recorded that the development Supabase project is provisioned. Password-reset completion remains on hold. |
| 0.7 | 22 December 2026 | Recorded owner approval of Open Food Facts and Open Prices as V1 data sources. |
| 0.8 | 22 December 2026 | Recorded that admin portal user management belongs to the approved admin portal domain. Authentication coding remains unchanged. |
