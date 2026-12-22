# Unspent Admin Portal Domain Summary

**Version:** 0.6  
**Date:** 22 December 2026  
**Status:** Summary of the approved [unspent_ADMIN_PORTAL_DOMAIN.md](unspent_ADMIN_PORTAL_DOMAIN.md). On 22 December 2026 the owner approved the admin portal scope, accepted the section 6 implementation details, recorded the remaining review decisions, approved the specification, and authorised coding. Implementation is in place. Signed-in manual checks still need the administrator password.

## 1. What is to be built

Build a separate Unspent admin portal for authorised administrators.

This capability covers:

- Standard admin user management, including search, disable and enable.
- High-level system visibility without raw logs or another user's financial records.
- Maintenance of the Unspent pricing catalogue.
- Maintenance of the user-profile questionnaire definition.
- Audit of admin actions.

It does not cover the consumer app journeys, Plus, bank transfers, raw database access, or viewing another user's recorded events, pots or questionnaire answers.

## 2. Sources and constraints

- Approved requirements: sections 3.3, 7 and 9. On 22 December 2026 the owner approved the admin portal scope.
- `US-D11`: an admin user supports locked-out accounts and can disable an account, but cannot restore access if the account email is lost.
- Pricing catalogue specification: Unspent owns the catalogue. Client apps must not write shared catalogue data. Catalogue maintenance now includes an item editor and controlled import.
- Questionnaire: approved Q1 to Q6 content. Answers stay in the user's private workspace.
- Product description: Unspent never holds customer funds.
- Brand guidelines: approved name, tagline, palette and logo artwork. Personality and application UI typography remain proposed.
- RSD admin guide: least privilege, confirmation, auditability, web-first, same Supabase backend.
- Tracker: admin portal coding was authorised on 22 December 2026.

## 3. Task-level behaviour

1. Only an authorised administrator can use the admin portal. The first administrator is seeded outside the portal. An existing administrator can grant and revoke later administrators.
2. An administrator can view, search and filter users, and can disable or enable an account after confirmation. Disable stores a flag. A disabled user cannot sign in. Data is kept.
3. An administrator cannot restore access when the account email is lost.
4. User management does not open that user's recorded events, pots, allocations or questionnaire answers.
5. Content moderation is not added, because Unspent V1 has no public reported-content workflow.
6. Feature flags are not added, because no Unspent feature-flag set is approved.
7. An administrator can see registered accounts, disabled accounts, published catalogue items, questionnaire completion states and recent admin actions. A failed load does not show a misleading zero.
8. An administrator can maintain catalogue items and prices through an item editor and controlled file or workbook import. Catalogue changes edit published items directly. Money stays integer pence. A missing price stays missing.
9. Catalogue changes do not rewrite confirmed user records.
10. Alias values are not invented.
11. An administrator can maintain the approved questionnaire definition only. Q1 stays capped at three goals. Q2 stays uncapped. Subscriptions stay a list.
12. Questionnaire maintenance does not invent new questions or view or change a user's stored answers. The consumer app reads the maintained definition from the database.
13. Admin actions are audited.
14. All Supabase access goes through `packages/data`.

## 4. Implementation details

On 22 December 2026 the owner accepted these details:

- Web admin surface in the existing Next.js app.
- Same Supabase backend and `packages/data`.
- Admin role enforced by RLS.
- No service-role key in the browser.
- Local Next.js hosting for now. Netlify when that is provisioned.
- MFA deferred. The first admin portal uses email-and-password sign-in.

## 5. Blockers

The specification is approved. Coding was authorised on 22 December 2026. Implementation is in place. Signed-in manual checks still need the administrator password.

## 6. Out of scope

- Consumer mobile journeys.
- Consumer web expansion.
- V2 Plus and intra-bank transfers.
- Raw database access.
- Viewing or editing another user's financial records.
- Inventing aliases, prices or questionnaire questions.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft admin portal domain summary created for review. Admin portal coding is not authorised. |
| 0.2 | 22 December 2026 | Recorded owner decisions for questionnaire-definition maintenance, catalogue editor plus import, and direct published-item edits. |
| 0.3 | 22 December 2026 | Recorded owner approval of admin portal scope, acceptance of section 6, and the remaining review decisions. Specification approval and coding authorisation remain outstanding. |
| 0.4 | 22 December 2026 | Product owner approved the admin portal domain specification. Coding is not authorised. |
| 0.5 | 22 December 2026 | Product owner authorised admin portal coding. |
| 0.6 | 22 December 2026 | Recorded that admin portal implementation is in place. Signed-in manual checks still need the administrator password. |
