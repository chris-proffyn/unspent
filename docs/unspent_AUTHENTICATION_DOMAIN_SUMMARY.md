# Unspent Authentication and Account Lifecycle Domain Summary

**Version:** 0.7  
**Date:** 22 December 2026  
**Status:** Summary of the approved [unspent_AUTHENTICATION_DOMAIN.md](unspent_AUTHENTICATION_DOMAIN.md). `US-D11` and eligibility decisions are recorded. Coding was authorised on 22 December 2026. The development Supabase project is provisioned. Open Food Facts and Open Prices are approved V1 data sources.

## 1. What is to be built

Build the first Unspent foundation: usual Supabase authentication, a private user workspace, and account settings access.

This capability covers:

- Sign-up, sign-in, sign-out and session handling.
- Email verification, as required by the RSD architecture.
- In-app password reset as the only recovery method.
- Immediate confirmed account deletion, with no data retained afterwards.
- Privacy-notice or terms acceptance before account creation.
- Age self-declaration before account creation. A UK bank account holder is not required for V1.
- A private workspace owned by the authenticated user (`US-F01`).
- Settings access for notification preferences and data controls (`US-F02`).
- User isolation through the data-access layer and RLS.

It does not cover catalogue, recording, questionnaire screens, pots, Plus or bank transfers.

## 2. Sources and constraints

- Approved requirements: `US-F01`, `US-F02`, `US-D01`, `US-D11`, sections 5.1 and 7.
- Product description: Unspent never holds customer funds. V1 does not move money.
- Brand guidelines: approved name, tagline, palette and logo artwork. Personality and application UI typography remain proposed.
- Questionnaire: separate from authentication; optional; must not block core use.
- RSD: Supabase Auth, email verification, Resend SMTP, no UI-to-Supabase calls, RLS, no service-role keys in clients, Jest tests, mobile-first UX.
- Tracker: authentication coding authorised; the development Supabase project is provisioned; Netlify is not provisioned.

## 3. Task-level behaviour

1. An unauthenticated user can create an account and sign in.
2. Email verification is required before the account is treated as verified.
3. A signed-in user reaches a private workspace. Another user cannot read or write that workspace.
4. The signed-in user can open settings. V1 settings do not include bank connection or Plus controls.
5. Sign-out clears the session.
6. The user can request a password reset in the app. If the account email cannot be reached, the account is unrecoverable.
7. The user can delete the account from settings after confirming and typing `confirm`. Deletion is immediate and no data is retained.
8. Users see their data through the normal product UI only. There is no extra data-viewing screen and no download or export. Data requests go through the privacy policy.
9. A user must accept the privacy notice or terms, and self-declare that they are 18+, before creating an account. A UK bank account holder is not required for V1.
10. Auth and settings failures show a clear next step.
11. All Supabase access goes through `packages/data`.
12. Secrets stay out of client code and logs.

## 4. Approved implementation details

- Email and password as the usual Supabase Auth method.
- A `profiles` record keyed to the authenticated user.
- Mobile-first auth and settings screens using approved brand colours and logo artwork.
- Live Resend email only after a development Supabase project exists.
- V1 processors are Supabase and Resend. Open Food Facts and Open Prices are approved V1 data sources.
- Unused account data kept for 6 months after last use; logs kept for 6 months.
- Updated Unspent privacy policy required before production launch.

## 5. Blockers

Implementation must not start while these remain unresolved or unapproved:

- Notification preference rules from `US-D05`, if settings implementation would otherwise invent them.
- Password-reset completion, currently on hold after the reset email opened outside the simulator.
- Updated Unspent privacy policy, before production launch.

## 6. Out of scope

- V2 Plus and intra-bank transfers.
- Admin portal.
- Consumer web expansion.
- Questionnaire, catalogue, recording, dashboard, pots and encouragement features.
