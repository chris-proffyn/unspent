# Unspent Pots Domain Summary

**Version:** 0.8  
**Date:** 22 December 2026  
**Status:** Summary of the approved [unspent_POTS_DOMAIN.md](unspent_POTS_DOMAIN.md). The section 6 implementation details are accepted. Pots coding was authorised and the pots domain is implemented.

## 1. What is to be built

Build personal savings pots or goals and allocations of recorded unspent amounts.

This capability covers:

- Creating personally meaningful savings pots or goals (`US-F50`).
- Allocating recorded unspent amounts to a pot or multiple pots (`US-F51`), once the allocation rules are confirmed.
- Keeping an allocated amount distinct from a recorded unspent amount.

It does not cover live catalogue search, questionnaire screens, recurrence, dashboard implementation, encouragement, Plus or bank transfers.

## 2. Sources and constraints

- Approved requirements: `US-C07`, `US-F50`, `US-F51`. `US-F52` remains proposed.
- Requirements `US-D07` currently say "You can decide sensible logic for these".
- Tracker: `US-D07` pot and allocation logic was left for a later decision. Cursor must not invent those rules.
- Product description: Unspent never holds customer funds. Creating a pot does not create a bank account.
- Brand guidelines: approved name, tagline, palette and logo artwork. Personality and application UI typography remain proposed.
- Recording domain: allocation recalculation after correction is deferred until this domain is specified.
- Authentication domain: signed-in private workspace; UI must not call Supabase directly.
- RSD: RLS, migrations, no service-role keys in clients, Jest tests, mobile-first UX.
- Tracker: pots coding remains blocked until this specification is approved and coding is authorised.

## 3. Task-level behaviour

1. A signed-in user can create a personally meaningful savings pot or goal.
2. Creating a pot does not create a bank account and does not record an unspent amount.
3. The user can allocate a recorded unspent amount to a pot, once the allocation rules are confirmed.
4. An allocation does not create an additional unspent amount.
5. An allocated amount is not described as money held by Unspent or present in a bank account.
6. One user cannot read or change another user's pots or allocations.
7. All Supabase access goes through `packages/data`.

## 4. Implementation details

These details were accepted by the product owner on 22 December 2026:

- Store pots and allocations in the authenticated workspace.
- Store allocated amounts as integer pence.
- Mobile-first pot screens using approved brand colours and logo artwork.

## 5. Blockers

Pots coding was authorised on 22 December 2026. The pots domain is implemented.

## 6. Out of scope

- Live catalogue search (`US-F15`).
- Questionnaire screens, recurrence, dashboard implementation and encouragement.
- V2 Plus and intra-bank transfers.
- Mapping pots to real bank accounts.
- Admin portal.
- Consumer web expansion.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft pots domain summary created for review. Pots coding is not authorised. |
| 0.2 | 22 December 2026 | Recorded that the owner will decide the pot and allocation rules. Pots coding is not authorised. |
| 0.8 | 22 December 2026 | Recorded completed pots implementation. |
