# Unspent Dashboard Domain Summary

**Version:** 0.7  
**Date:** 22 December 2026  
**Status:** Summary of the approved [unspent_DASHBOARD_DOMAIN.md](unspent_DASHBOARD_DOMAIN.md). The section 6 implementation details are accepted. Dashboard coding was authorised and the dashboard domain is implemented.

## 1. What is to be built

Build the real-time dashboard of recorded unspent totals.

This capability covers:

- Daily, weekly, monthly and lifetime recorded totals (`US-F40`).
- Updating those totals as records are confirmed.
- Keeping recorded totals distinct from allocated amounts and from any claim that money has moved.

It does not cover live catalogue search, questionnaire screens, recurrence, pots implementation, encouragement, Plus or bank transfers.

## 2. Sources and constraints

- Approved requirements: `US-C06`, `US-F40`. `US-F41` direction is confirmed. `US-F42` remains proposed.
- `US-D06`: daily, weekly, monthly and alltime periods; week start Monday. On 22 December 2026 the owner decided that dashboard periods use the user's device local timezone. Remaining items are TBC.
- Product description: Unspent never holds customer funds.
- Brand guidelines: approved name, tagline, palette and logo artwork. Personality and application UI typography remain proposed.
- Recording domain: amounts are integer pence. Dashboard recalculation after correction is deferred until this domain is specified.
- Authentication domain: signed-in private workspace; UI must not call Supabase directly.
- RSD: RLS, migrations, no service-role keys in clients, Jest tests, mobile-first UX.
- Tracker: dashboard coding remains blocked until this specification is approved and coding is authorised.

## 3. Task-level behaviour

1. A signed-in user can see recorded unspent totals for daily, weekly, monthly and lifetime periods.
2. Totals update as records are confirmed.
3. The week starts on Monday.
4. Dashboard periods use the user's device local timezone.
5. A recorded total is not described as money held or transferred by Unspent.
6. A goal allocation does not create an additional unspent amount.
7. A failure does not silently show misleading totals.
8. One user cannot see another user's totals.
9. All Supabase access goes through `packages/data`.

## 4. Implementation details

These details were accepted by the product owner on 22 December 2026:

- Calculate dashboard totals from the authenticated user's recorded events.
- Mobile-first dashboard screens using approved brand colours and logo artwork.

## 5. Blockers

Dashboard coding was authorised on 22 December 2026. The dashboard domain is implemented.

## 6. Out of scope

- Live catalogue search (`US-F15`).
- Questionnaire screens, recurrence, pots implementation and encouragement.
- V2 Plus and intra-bank transfers.
- Admin portal.
- Consumer web expansion.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft dashboard domain summary created for review. Dashboard coding is not authorised. |
| 0.2 | 22 December 2026 | Recorded that dashboard periods use the user's device local timezone. Dashboard coding is not authorised. |
| 0.7 | 22 December 2026 | Recorded completed dashboard implementation. |
