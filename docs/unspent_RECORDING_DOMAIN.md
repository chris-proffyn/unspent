# Unspent Recording Domain

**Version:** 0.22  
**Date:** 22 December 2026  
**Status:** Approved by the product owner on 22 December 2026. The section 6 implementation details are accepted. Recording coding was authorised on 22 December 2026. Recording is implemented. Confirmed inputs are recorded. On 22 December 2026 the owner confirmed the amount rules: for an avoided purchase, unspent = expected spend minus actual spend, where actual spend is zero; for a lower-cost alternative, unspent = expected spend minus actual spend, where the difference is positive. On 22 December 2026 the owner decided that if actual spend equals or exceeds expected spend, Unspent does not record an event, tells the user the amount is not a saving, and asks them to change the amounts. On 22 December 2026 the owner decided that if a user records the same item again, Unspent asks them to confirm; if they confirm, the repeat event is allowed. On 22 December 2026 the owner decided that a retry of the same submission keeps the first confirmed recording and does not create a second event. On 22 December 2026 the owner confirmed `US-F21`: maintain a history of the user's confirmed recorded events. On 22 December 2026 the owner confirmed `US-F22`: permit correction of records. Users have full CRUD capabilities for recorded events. For existing events, a user can update or delete an event only where an account transfer including that item has not taken place. Proposed details remain proposed. On 22 December 2026 the owner decided that a user can record an unspent event for a date earlier than today. There is no limit on how far back the user may go. On 22 December 2026 the owner deferred partial saving until the questionnaire and real-time questions are specified. Until then, recording does not offer a partial-saving flow based on questionnaire answers or real-time questions. On 22 December 2026 the owner decided that a user cannot record an unspent event for a date later than today. A user can record today or an earlier date only. On 22 December 2026 the owner confirmed that recorded unspent amounts are stored as integer pence. On 22 December 2026 the owner decided that a recorded event does not need the proposed date/time, currency, original calculation inputs and price-provenance bundle. A recorded event keeps the confirmed price and the event date. History can show those. Currency and amount input are validated. Recurring-event exclusion and dashboard/allocation recalculation are deferred until those later domains are specified.

## 1. Purpose

This document specifies the next Unspent domain: recording a consciously avoided purchase or lower-cost alternative and the unspent amount (`US-F20`), maintaining a history of the user's confirmed recorded events (`US-F21`), and permitting correction of records (`US-F22`). Users have full CRUD capabilities. For existing events, a user can update or delete an event only where an account transfer including that item has not taken place.

It records confirmed product inputs, RSD engineering constraints, proposed details and open decisions. Proposed details and open decisions must not be treated as approved implementation rules.

## 2. Sources

Read with:

- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md): approved V1 baseline, sections 2.1, 4.1, 5.3, 6, 7 and 9.
- [unspent_PRODUCT_DESCRIPTION.md](unspent_PRODUCT_DESCRIPTION.md): product intent and no-custody constraint.
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md): approved identity and copy constraints. Personality and application UI typography remain proposed.
- [unspent_USER_PROFILE_QUESTIONNAIRE.md](unspent_USER_PROFILE_QUESTIONNAIRE.md): questionnaire answers may later inform partial-saving inputs. Questionnaire implementation is a later domain.
- [unspent_AUTHENTICATION_DOMAIN.md](unspent_AUTHENTICATION_DOMAIN.md): authenticated private workspace and data-access rules.
- [unspent_CATALOGUE_DOMAIN.md](unspent_CATALOGUE_DOMAIN.md): implemented source-led catalogue items, default prices, user adjustments, favourites and custom items.
- [unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md](unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md): draft Unspent-owned catalogue direction. Detailed workflows remain proposed.
- [unspent_PROJECT_STATUS_TRACKER.md](unspent_PROJECT_STATUS_TRACKER.md): current permitted work.
- Root `.cursorrules`, `AGENTS.md`, and the RSD architecture, UX, data, testing and development guides.

## 3. Scope

### 3.1 In scope for this domain, once approved

- Recording a consciously avoided purchase or lower-cost alternative and the unspent amount (`US-F20`).
- Maintaining a history of the user's confirmed recorded events (`US-F21`).
- Permitting correction of records (`US-F22`). Users have full CRUD capabilities. For existing events, a user can update or delete an event only where an account transfer including that item has not taken place.
- Using a catalogue item, favourite, custom item or user-entered price already available from the approved catalogue domain.
- Keeping a recorded unspent amount distinct from a suggested price, a later allocation, and any V2 bank transfer.
- Keeping the richer snapshot: comparison inputs, item identity, quantity, currency, calculation method, provenance, confirmed amount and event date. History can show those.
- Mobile-first recording screens for iOS and Android. Web remains secondary.
- Data access through `packages/data`. UI code must not call Supabase directly.

### 3.2 Deferred

- Recurring-event exclusion is deferred until the recurrence domain is specified.
- Correction recalculation of dashboard and allocation totals is deferred until those later domains are specified.

### 3.3 Out of scope

- Live catalogue search (`US-F15`). That later task is deferred.
- Questionnaire screens. Approved questionnaire answers may later inform recording inputs, but questionnaire implementation is separate.
- Recurrence, dashboard, pots, encouragement, insights and challenges.
- Plus, bank-account connection and intra-bank transfers. Those are V2.
- Admin portal recording management, unless a later scope decision adds it.
- Inventing `US-D04` duplicate, adjustment, UI-handling, backdating, deletion or linked-event rules.

## 4. Confirmed inputs and constraints

| Source | Constraint |
|---|---|
| `US-F20` | Record a consciously avoided purchase or lower-cost alternative and the unspent amount. |
| `US-C02` | Record an avoided everyday purchase or a lower-cost alternative. Provide intuitive visual item selection. |
| `US-D01` | UK, GBP, 18+. A UK bank account holder is not required. |
| `US-D04` | Allow users full access to events. Users can select a partial saving amount based on data they have input either via the questionnaire or via real-time questions. On 22 December 2026 the owner decided that if actual spend equals or exceeds expected spend, Unspent does not record an event, tells the user the amount is not a saving, and asks them to change the amounts. On 22 December 2026 the owner decided that if a user records the same item again, Unspent asks them to confirm; if they confirm, the repeat event is allowed. On 22 December 2026 the owner decided that a retry of the same submission keeps the first confirmed recording and does not create a second event. On 22 December 2026 the owner decided that users have full CRUD capabilities for recorded events. For existing events, a user can update or delete an event only where an account transfer including that item has not taken place. On 22 December 2026 the owner decided that a user can record an unspent event for a date earlier than today. There is no limit on how far back the user may go. On 22 December 2026 the owner deferred partial saving until the questionnaire and real-time questions are specified. Until then, recording does not offer a partial-saving flow based on questionnaire answers or real-time questions. On 22 December 2026 the owner decided that a user cannot record an unspent event for a date later than today. A user can record today or an earlier date only. On 22 December 2026 the owner confirmed that recorded unspent amounts are stored as integer pence. On 22 December 2026 the owner decided that a recorded event does not need the proposed date/time, currency, original calculation inputs and price-provenance bundle. A recorded event keeps the confirmed price and the event date. History can show those. Currency and amount input are validated. Recurring-event exclusion and dashboard/allocation recalculation are deferred until those later domains are specified. |
| Requirements 2.1 | An amount recorded as unspent is not necessarily money saved in a bank account. |
| Requirements 4.1 | The user identifies an item or activity, chooses a catalogue entry or their own item, sees a default or previously personalised price, confirms or adjusts the relevant amount, and records the event. Dashboard and allocation updates belong to later domains. The draft pricing catalogue specification proposes comparison display details. Those details remain proposed. |
| Requirements 5.2 | A user may edit a price before recording. An updated catalogue price does not retrospectively change confirmed historical values. |
| Requirements 5.3 | `US-F20`, `US-F21` and `US-F22` are confirmed. Users have full CRUD capabilities for recorded events. For existing events, a user can update or delete an event only where an account transfer including that item has not taken place. On 22 December 2026 the owner confirmed: for an avoided purchase, unspent = expected spend minus actual spend, where actual spend is zero; for a lower-cost alternative, unspent = expected spend minus actual spend, where the difference is positive. If actual spend equals or exceeds expected spend, Unspent does not record an event, tells the user the amount is not a saving, and asks them to change the amounts. If a user records the same item again, Unspent asks them to confirm; if they confirm, the repeat event is allowed. A retry of the same submission keeps the first confirmed recording and does not create a second event. Remaining section 5.3 details stay proposed. On 22 December 2026 the owner decided that a user can record an unspent event for a date earlier than today. There is no limit on how far back the user may go. On 22 December 2026 the owner deferred partial saving until the questionnaire and real-time questions are specified. Until then, recording does not offer a partial-saving flow based on questionnaire answers or real-time questions. On 22 December 2026 the owner decided that a user cannot record an unspent event for a date later than today. A user can record today or an earlier date only. On 22 December 2026 the owner confirmed that recorded unspent amounts are stored as integer pence. On 22 December 2026 the owner decided that a recorded event does not need the proposed date/time, currency, original calculation inputs and price-provenance bundle. A recorded event keeps the confirmed price and the event date. History can show those. Currency and amount input are validated. Recurring-event exclusion and dashboard/allocation recalculation are deferred until those later domains are specified. |
| Requirements 6 | A recorded unspent amount is the user's confirmed amount not spent, or the difference from a lower-cost alternative. It is not a bank balance. |
| Catalogue domain | Catalogue browsing, favouriting or adding a custom item does not record an unspent amount. Money is stored as integer pence. Price provenance must be explainable. |
| Questionnaire | After user confirmation, answers may create starting favourites, pots and recurring opportunities. Nothing is created without that confirmation. Questionnaire implementation is a later domain. |
| RSD data rules | UI must not call Supabase directly. RLS is required on user-facing tables. Service-role keys must never be used in client code. Schema changes must be migrations. |
| Brand | Use the approved name, tagline, palette and logo artwork. Do not imply that Unspent holds money. Do not shame purchases or encourage skipping essential items. Do not use uncorrected tagline lockups. |

## 5. Required behaviour

These behaviours follow confirmed requirements. Proposed details stay proposed until the owner confirms them.

### 5.1 Recording an event

1. A signed-in user can record a consciously avoided purchase or a lower-cost alternative and the unspent amount.
2. The user can start from a catalogue item, a favourite, a custom item, or their own item.
3. Where a default or previously personalised price is available, Unspent can show it. The user can confirm or adjust the relevant amount before recording.
4. Recording an event is an explicit user action. Browsing, favouriting or adding a custom item does not record an unspent amount.
5. A recorded amount is not a bank balance and must not be described as money held or transferred by Unspent.
6. Recording must work without a bank account.
7. Recording must not judge purchases or recommend foregoing essential food, healthcare or other necessary spending.

### 5.2 Amounts and provenance

1. Launch currency is GBP. Currency and amount input are validated.
2. Recorded unspent amounts are stored as integer pence. Recording must not use floating-point rounding for stored amounts.
3. A recorded event keeps the richer snapshot: comparison inputs, item identity, quantity, currency, calculation method, provenance, confirmed amount and event date. History can show those.
4. A multipack's hypothetical saving is not recorded unless the user confirms a comparable quantity. The same benefit is not counted both when buying a pack and when using its contents.
5. A later change to a catalogue default must not rewrite a price the user has already confirmed for a recorded event.
6. A missing price is not zero unless the user enters zero.
7. For an avoided purchase, unspent = expected spend minus actual spend, where actual spend is zero. For a lower-cost alternative, unspent = expected spend minus actual spend, where the difference is positive.
8. If actual spend equals or exceeds expected spend, Unspent does not record an event, tells the user the amount is not a saving, and asks them to change the amounts.
9. If a user records the same item again, Unspent asks them to confirm. If they confirm, the repeat event is allowed.
10. A retry of the same submission keeps the first confirmed recording and does not create a second event.
11. `US-D04` allows a partial saving amount based on questionnaire answers or real-time questions. On 22 December 2026 the owner deferred that partial-saving flow until the questionnaire and real-time questions are specified. Until then, recording does not offer a partial-saving flow based on questionnaire answers or real-time questions. Questionnaire screens are not built in this domain. Cursor must not invent the deferred partial-saving rules.

### 5.3 Access and isolation

1. Recorded events belong to the authenticated user.
2. One user cannot read or change another user's events.
3. Users have full access to their own events, as recorded in `US-D04`.
4. Users see their data through the normal product UI only. There is no extra data-viewing screen and no download or export.

### 5.4 History and correction

1. A signed-in user can see a history of their confirmed recorded events.
2. History shows the user's own events only. One user cannot see another user's history.
3. A signed-in user has full CRUD capabilities for their recorded events (`US-F22`).
4. For existing events, a user can update or delete an event only where an account transfer including that item has not taken place.
5. V1 has no account transfers. The transfer constraint applies when V2 transfers exist.
6. A user can record an unspent event for a date earlier than today.
7. There is no limit on how far back the user may go.
8. A user cannot record an unspent event for a date later than today. A user can record today or an earlier date only.

## 6. Implementation details

These details were accepted by the product owner on 22 December 2026.

- Store recorded events in the authenticated workspace, keyed to `auth.uid()`, with UUID keys and `created_at` / `updated_at`.
- Keep the confirmed price and the event date with the recorded event.
- Keep recording screens mobile-first, portrait-first, with labelled fields, 44px tap targets and readable errors.
- Use approved brand colours and logo artwork. Do not use uncorrected tagline lockups.
- Keep the current web placeholder as a secondary surface.

## 7. Remaining open items

Cursor must not invent the missing rules. Later domains remain deferred and must not be invented here.

| ID | Open item | Why it blocks this domain |
|---|---|---|
| Later domains | Dashboard, pots, recurrence | Recurring-event exclusion and dashboard/allocation recalculation are deferred until those later domains are specified. Those domains must not be invented here. |

On 22 December 2026 the owner adopted the richer recording snapshot and the multipack rule. Recording coding was authorised on 22 December 2026. Recording is implemented.

## 8. Data and security

Proposed data concepts. Schema changes still go through migrations after coding is authorised:

- Recorded events are user-owned, keyed to `auth.uid()`, with UUID keys and `created_at` / `updated_at`.
- RLS default is deny, then allow the owner.
- Allowed and denied access paths must both be tested.
- Schema changes go through `supabase/migrations`.
- Logs must not include secrets or unnecessary personal data.
- Immediate account deletion must remove the user's recorded events, in line with the approved authentication domain.

## 9. User-facing constraints

- Mobile-first, portrait-first.
- UK English.
- Clear errors that say what happened and what the user can do next.
- Distinguish a suggested price from a recorded unspent amount.
- Do not imply that Unspent holds money.
- Do not present a missing price as zero unless the user enters zero.
- Copy must follow the approved brand guidelines. Proposed personality and tone remain proposed.

## 10. Acceptance for implementation

Implementation may begin only when:

1. The product owner approves this specification, including the proposed details they accept.
2. Blocking open items in section 7 are resolved or explicitly deferred with a safe interim rule.
3. The companion summary and implementation tasks remain consistent with the approved specification.
4. The owner authorises coding for this domain.
5. The tracker records that authorisation.

This specification is approved. Recording coding was authorised on 22 December 2026. Recording is implemented.

## 11. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft recording specification created for review. Confirmed `US-F20` and `US-D04` inputs are recorded. Proposed history, correction and amount rules stay proposed. Open `US-D04` rules are not invented. |
| 0.2 | 22 December 2026 | Confirmed the recording amount rules: for an avoided purchase, unspent = expected spend minus actual spend, where actual spend is zero; for a lower-cost alternative, unspent = expected spend minus actual spend, where the difference is positive. |
| 0.3 | 22 December 2026 | Confirmed that if actual spend equals or exceeds expected spend, Unspent does not record an event, tells the user the amount is not a saving, and asks them to change the amounts. |
| 0.4 | 22 December 2026 | Confirmed that if a user records the same item again, Unspent asks them to confirm. If they confirm, the repeat event is allowed. |
| 0.5 | 22 December 2026 | Confirmed that a retry of the same submission keeps the first confirmed recording and does not create a second event. |
| 0.6 | 22 December 2026 | Confirmed `US-F21`: maintain a history of the user's confirmed recorded events. |
| 0.7 | 22 December 2026 | Confirmed `US-F22`: permit correction of records. The detailed correction rules remain open. |
| 0.8 | 22 December 2026 | Confirmed that users have full CRUD capabilities for recorded events. For existing events, a user can update an event only where an account transfer including that item has not taken place. |
| 0.9 | 22 December 2026 | Confirmed that a user cannot delete an event after an account transfer including that item has taken place. |
| 0.10 | 22 December 2026 | Confirmed that a user can record an unspent event for a date earlier than today. How far back a user may go remains open. |
| 0.11 | 22 December 2026 | Confirmed that there is no limit on how far back a user may record an unspent event. |
| 0.12 | 22 December 2026 | Deferred partial saving until the questionnaire and real-time questions are specified. Until then, recording does not offer a partial-saving flow based on questionnaire answers or real-time questions. |
| 0.13 | 22 December 2026 | Confirmed that a user cannot record an unspent event for a date later than today. A user can record today or an earlier date only. |
| 0.14 | 22 December 2026 | Confirmed that recorded unspent amounts are stored as integer pence. |
| 0.15 | 22 December 2026 | Recorded that a recorded event does not need the proposed date/time, currency, original calculation inputs and price-provenance bundle. A recorded event records the confirmed price at the time of entry. |
| 0.16 | 22 December 2026 | Confirmed that a recorded event keeps the confirmed price and the event date. History can show those. |
| 0.17 | 22 December 2026 | Confirmed currency and amount validation for recording. Deferred recurring-event exclusion and dashboard/allocation recalculation until those later domains are specified. |
| 0.18 | 22 December 2026 | Recorded owner approval of the recording domain specification. Recording coding is not authorised. |
| 0.19 | 22 December 2026 | Accepted the recording section 6 implementation details. Recording coding is not authorised. |
| 0.20 | 22 December 2026 | Recorded that the draft pricing catalogue specification does not change the approved recording rule that a recorded event keeps the confirmed price and the event date. |
| 0.21 | 22 December 2026 | Recorded that a recorded event keeps the richer snapshot and that the multipack rule is adopted. Recording coding is not authorised. |
| 0.22 | 22 December 2026 | Recorded owner authorisation to begin recording coding and the implemented recording journeys. |
