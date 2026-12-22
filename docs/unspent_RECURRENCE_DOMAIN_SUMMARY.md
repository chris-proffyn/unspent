# Unspent Recurrence Domain Summary

**Version:** 0.6  
**Date:** 22 December 2026  
**Status:** Summary of the approved [unspent_RECURRENCE_DOMAIN.md](unspent_RECURRENCE_DOMAIN.md). The section 6 implementation details are accepted. Recurrence coding was authorised and the recurrence domain is implemented.

## 1. What is to be built

Build recurring savings opportunities and confirmation prompts.

This capability covers:

- Creating recurring savings opportunities based on user-defined habits (`US-F30`).
- Prompting the user to confirm whether a recurring saving occurred (`US-F31`).
- Recording a confirmed qualifying amount through the approved recording rules.
- Keeping an opportunity distinct from a recorded unspent amount.

It does not cover live catalogue search, questionnaire screens, dashboard, pots, encouragement, Plus or bank transfers.

## 2. Sources and constraints

- Approved requirements: `US-C05`, `US-F30`, `US-F31`, section 4.2. `US-F32` remains proposed. On 22 December 2026 the owner decided daily, weekly and monthly frequencies, and that a missed, dismissed or declined prompt does not record a saving. Remaining `US-D05` items are unanswered.
- Product description: Unspent never holds customer funds.
- Brand guidelines: approved name, tagline, palette and logo artwork. Personality and application UI typography remain proposed.
- Recording domain: only a confirmed qualifying amount is recorded. Recurring-event exclusion is deferred until this domain is specified.
- Authentication domain: signed-in private workspace; UI must not call Supabase directly.
- RSD: RLS, migrations, no service-role keys in clients, Jest tests, mobile-first UX.
- Tracker: recurrence coding remains blocked until this specification is approved and coding is authorised.

## 3. Task-level behaviour

1. A signed-in user can create a recurring savings opportunity based on a user-defined habit.
2. V1 recurring opportunities use daily, weekly and monthly frequencies.
3. Creating an opportunity does not record an unspent amount.
4. Unspent prompts the user at the relevant occurrence.
5. The user can confirm the actual saving, adjust the value, or indicate that it was not made.
6. Only a confirmed qualifying amount is recorded.
7. If a recurring prompt is missed, dismissed or declined, Unspent does not record a saving. The user can still record that item later as a normal event.
8. Notification delivery alone does not create a recorded unspent amount.
9. One user cannot read or change another user's opportunities.
10. All Supabase access goes through `packages/data`.

## 4. Implementation details

These details were accepted by the product owner on 22 December 2026:

- Store recurring opportunities in the authenticated workspace.
- Mobile-first recurrence screens using approved brand colours and logo artwork.

## 5. Blockers

Recurrence coding was authorised on 22 December 2026. The recurrence domain is implemented. Quiet times were not invented.

## 6. Out of scope

- Live catalogue search (`US-F15`).
- Questionnaire screens, dashboard, pots and encouragement.
- V2 Plus and intra-bank transfers.
- Admin portal.
- Consumer web expansion.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft recurrence domain summary created for review. Recurrence coding is not authorised. |
| 0.2 | 22 December 2026 | Recorded daily, weekly and monthly frequencies, and that a missed, dismissed or declined prompt does not record a saving. Recurrence coding is not authorised. |
| 0.6 | 22 December 2026 | Recorded completed recurrence implementation. |
