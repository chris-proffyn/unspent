# Unspent Recording Domain Summary

**Version:** 0.22  
**Date:** 22 December 2026  
**Status:** Summary of the approved [unspent_RECORDING_DOMAIN.md](unspent_RECORDING_DOMAIN.md). The section 6 implementation details are accepted. Recording coding was authorised on 22 December 2026. Recording is implemented. On 22 December 2026 the owner confirmed the amount rules: for an avoided purchase, unspent = expected spend minus actual spend, where actual spend is zero; for a lower-cost alternative, unspent = expected spend minus actual spend, where the difference is positive. On 22 December 2026 the owner decided that if actual spend equals or exceeds expected spend, Unspent does not record an event, tells the user the amount is not a saving, and asks them to change the amounts. On 22 December 2026 the owner decided that if a user records the same item again, Unspent asks them to confirm; if they confirm, the repeat event is allowed. On 22 December 2026 the owner decided that a retry of the same submission keeps the first confirmed recording and does not create a second event. On 22 December 2026 the owner confirmed `US-F21`: maintain a history of the user's confirmed recorded events. On 22 December 2026 the owner confirmed `US-F22`: permit correction of records. Users have full CRUD capabilities for recorded events. For existing events, a user can update or delete an event only where an account transfer including that item has not taken place. On 22 December 2026 the owner decided that a user can record an unspent event for a date earlier than today. There is no limit on how far back the user may go. On 22 December 2026 the owner deferred partial saving until the questionnaire and real-time questions are specified. Until then, recording does not offer a partial-saving flow based on questionnaire answers or real-time questions. On 22 December 2026 the owner decided that a user cannot record an unspent event for a date later than today. A user can record today or an earlier date only. On 22 December 2026 the owner confirmed that recorded unspent amounts are stored as integer pence. On 22 December 2026 the owner decided that a recorded event does not need the proposed date/time, currency, original calculation inputs and price-provenance bundle. A recorded event keeps the confirmed price and the event date. History can show those. Currency and amount input are validated. Recurring-event exclusion and dashboard/allocation recalculation are deferred until those later domains are specified.

## 1. What is to be built

Build recording of a consciously avoided purchase or lower-cost alternative and the unspent amount.

This capability covers:

- Recording an unspent event from a catalogue item, favourite, custom item or the user's own item (`US-F20`).
- Confirming or adjusting the relevant amount before recording.
- Keeping a recorded unspent amount distinct from a suggested price, a later allocation, and any V2 bank transfer.
- Keeping the richer snapshot: comparison inputs, item identity, quantity, currency, calculation method, provenance, confirmed amount and event date. History can show those.
- Isolation of each user's recorded events.
- A history of the user's confirmed recorded events (`US-F21`).
- Correction of recorded events (`US-F22`). Users have full CRUD capabilities. For existing events, a user can update or delete an event only where an account transfer including that item has not taken place.

It does not cover live catalogue search, questionnaire screens, recurrence, dashboard, pots, encouragement, Plus or bank transfers.

## 2. Sources and constraints

- Approved requirements: `US-F20`, `US-F21`, `US-F22`, `US-C02`, `US-D01`, `US-D04`, sections 2.1, 4.1, 5.3, 6 and 7.
- Product description: Unspent never holds customer funds. V1 does not move money. A recorded amount is not necessarily money saved in a bank account.
- Brand guidelines: approved name, tagline, palette and logo artwork. Personality and application UI typography remain proposed.
- Catalogue domain: browsing or favouriting does not record an event. Money uses integer pence. Price provenance must be explainable.
- Authentication domain: signed-in private workspace; UI must not call Supabase directly.
- Questionnaire: answers may later inform partial-saving inputs. Questionnaire implementation is separate.
- RSD: RLS, migrations, no service-role keys in clients, Jest tests, mobile-first UX.
- Tracker: recording is implemented. Questionnaire, recurrence, dashboard, pots, encouragement, Plus and bank transfers remain blocked.

## 3. Task-level behaviour

1. A signed-in user can record a consciously avoided purchase or a lower-cost alternative and the unspent amount.
2. The user can start from a catalogue item, a favourite, a custom item, or their own item.
3. The user can confirm or adjust the relevant amount before recording.
4. Browsing, favouriting or adding a custom item does not record an unspent amount.
5. A recorded amount is not described as money held or transferred by Unspent.
6. Recording uses GBP. Recorded unspent amounts are stored as integer pence. For an avoided purchase, unspent = expected spend minus actual spend, where actual spend is zero. For a lower-cost alternative, unspent = expected spend minus actual spend, where the difference is positive. If actual spend equals or exceeds expected spend, Unspent does not record an event, tells the user the amount is not a saving, and asks them to change the amounts.
7. A recorded event keeps the richer snapshot: comparison inputs, item identity, quantity, currency, calculation method, provenance, confirmed amount and event date. History can show those. A multipack saving is recorded only when the user confirms a comparable quantity, and the same benefit is not double-counted.
8. Currency and amount input are validated.
9. A later catalogue default change does not rewrite a confirmed historical value.
10. One user cannot read or change another user's events. Users have full access to their own events.
11. All Supabase access goes through `packages/data`.
12. If a user records the same item again, Unspent asks them to confirm. If they confirm, the repeat event is allowed.
13. A retry of the same submission keeps the first confirmed recording and does not create a second event.
14. A signed-in user can see a history of their confirmed recorded events.
15. A signed-in user has full CRUD capabilities for their recorded events. For existing events, a user can update or delete an event only where an account transfer including that item has not taken place.
16. A user can record an unspent event for a date earlier than today. There is no limit on how far back the user may go.
17. A user cannot record an unspent event for a date later than today. A user can record today or an earlier date only.
18. Partial saving based on questionnaire answers or real-time questions is deferred until those later domains are specified. Until then, recording does not offer that partial-saving flow.
19. Recurring-event exclusion and dashboard/allocation recalculation are deferred until those later domains are specified.

## 4. Implementation details

These details were accepted by the product owner on 22 December 2026:

- Store recorded events in the authenticated workspace.
- Keep the confirmed price and the event date with the event.
- Mobile-first recording screens using approved brand colours and logo artwork.

## 5. Blockers

Recording coding was authorised and the recording journeys are implemented.

A recorded event keeps the richer snapshot. The multipack rule is adopted. Questionnaire, recurrence, dashboard, pots, encouragement, Plus and bank transfers remain separate domains.

## 6. Out of scope

- Live catalogue search (`US-F15`).
- Questionnaire screens.
- Recurrence, dashboard, pots and encouragement.
- V2 Plus and intra-bank transfers.
- Admin portal.
- Consumer web expansion.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.20 | 22 December 2026 | Recorded that the draft pricing catalogue specification does not change the approved recording rule that a recorded event keeps the confirmed price and the event date. |
| 0.21 | 22 December 2026 | Recorded the richer recording snapshot and the multipack rule. Recording coding is not authorised. |
| 0.22 | 22 December 2026 | Recorded owner authorisation to begin recording coding and the implemented recording journeys. |
