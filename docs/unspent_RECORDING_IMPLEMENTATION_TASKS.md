# Unspent Recording Implementation Tasks

**Version:** 0.22  
**Date:** 22 December 2026  
**Status:** Plan for the approved recording domain. The section 6 implementation details are accepted. Coding was authorised on 22 December 2026. Recording is implemented. On 22 December 2026 the owner confirmed the amount rules: for an avoided purchase, unspent = expected spend minus actual spend, where actual spend is zero; for a lower-cost alternative, unspent = expected spend minus actual spend, where the difference is positive. On 22 December 2026 the owner decided that if actual spend equals or exceeds expected spend, Unspent does not record an event, tells the user the amount is not a saving, and asks them to change the amounts. On 22 December 2026 the owner decided that if a user records the same item again, Unspent asks them to confirm; if they confirm, the repeat event is allowed. On 22 December 2026 the owner decided that a retry of the same submission keeps the first confirmed recording and does not create a second event. On 22 December 2026 the owner confirmed `US-F21`: maintain a history of the user's confirmed recorded events. On 22 December 2026 the owner confirmed `US-F22`: permit correction of records. Users have full CRUD capabilities for recorded events. For existing events, a user can update or delete an event only where an account transfer including that item has not taken place. On 22 December 2026 the owner decided that a user can record an unspent event for a date earlier than today. There is no limit on how far back the user may go. On 22 December 2026 the owner deferred partial saving until the questionnaire and real-time questions are specified. Until then, recording does not offer a partial-saving flow based on questionnaire answers or real-time questions. On 22 December 2026 the owner decided that a user cannot record an unspent event for a date later than today. A user can record today or an earlier date only. On 22 December 2026 the owner confirmed that recorded unspent amounts are stored as integer pence. On 22 December 2026 the owner decided that a recorded event does not need the proposed date/time, currency, original calculation inputs and price-provenance bundle. A recorded event keeps the confirmed price and the event date. History can show those. Currency and amount input are validated. Recurring-event exclusion and dashboard/allocation recalculation are deferred until those later domains are specified. Remaining open rules must not be invented.

## 1. Sources

- [unspent_RECORDING_DOMAIN.md](unspent_RECORDING_DOMAIN.md)
- [unspent_RECORDING_DOMAIN_SUMMARY.md](unspent_RECORDING_DOMAIN_SUMMARY.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-F20`, `US-D01`, `US-D04`, sections 4.1, 5.3 and 6
- [unspent_CATALOGUE_DOMAIN.md](unspent_CATALOGUE_DOMAIN.md)
- [unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md](unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md)
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md)
- RSD architecture, data modelling, UX, testing and development guides

## 2. Preconditions

- [x] Product owner approves the recording domain specification.
- [x] The recording section 6 implementation details are accepted.
- [x] Blocking `US-D04` items for this build are resolved or explicitly deferred with a safe interim rule.
- [x] `US-F21` history is confirmed: maintain a history of the user's confirmed recorded events.
- [x] `US-F22` correction is confirmed: permit correction of records.
- [x] Users have full CRUD capabilities for recorded events. For existing events, a user can update or delete an event only where an account transfer including that item has not taken place.
- [x] Deletion is blocked after an account transfer including that item has taken place.
- [x] Backdating is confirmed: a user can record an unspent event for a date earlier than today.
- [x] There is no limit on how far back a user may record an unspent event.
- [x] A user cannot record an unspent event for a date later than today. A user can record today or an earlier date only.
- [x] Recorded unspent amounts are stored as integer pence.
- [x] A recorded event keeps the richer snapshot: comparison inputs, item identity, quantity, currency, calculation method, provenance, confirmed amount and event date. The multipack rule is adopted.
- [x] The avoided-purchase and lower-cost-alternative amount rules are confirmed.
- [x] Zero or negative difference handling is confirmed: do not record an event, tell the user the amount is not a saving, and ask them to change the amounts.
- [x] Repeat recording of the same item is confirmed: ask the user to confirm, then allow the repeat event if they confirm.
- [x] Retry of the same submission is confirmed: keep the first confirmed recording and do not create a second event.
- [x] Currency and amount input are validated.
- [x] Recurring-event exclusion and dashboard/allocation recalculation are deferred until those later domains are specified.
- [x] Partial saving is deferred until the questionnaire and real-time questions are specified. Until then, recording does not offer a partial-saving flow based on questionnaire answers or real-time questions.
- [x] Owner authorises implementation of this domain. Recording coding was authorised on 22 December 2026.
- [x] A recorded event keeps the richer snapshot. The multipack rule is adopted.

## 3. Implementation tasks

Do not start these tasks until section 2 is complete.

### 3.1 Data-access and amounts

- [x] 3.1.1 Add recording operations to `packages/data`. Keep UI free of direct Supabase calls.
- [x] 3.1.2 Store recorded amounts as integer pence.
- [x] 3.1.3 Record the richer snapshot: comparison inputs, item identity, quantity, currency, calculation method, provenance, confirmed amount and event date.
- [x] 3.1.4 Fail clearly when a recording operation cannot be completed.

### 3.2 Schema and access control

- [x] 3.2.1 Add a migration for approved recorded-event records.
- [x] 3.2.2 Enable RLS and owner-only policies for user-owned recording data.
- [x] 3.2.3 Document allowed and denied access paths.

### 3.3 Recording journeys

- [x] 3.3.1 Implement mobile recording of an avoided purchase or lower-cost alternative.
- [x] 3.3.2 Allow the user to start from a catalogue item, favourite, custom item or their own item.
- [x] 3.3.3 Allow the user to confirm or adjust the relevant amount before recording.
- [x] 3.3.4 Keep browsing, favouriting and custom-item creation from recording an unspent amount.
- [x] 3.3.5 Implement a history of the user's confirmed recorded events.
- [x] 3.3.6 Implement full CRUD for recorded events. Allow update or deletion of an existing event only where an account transfer including that item has not taken place.
- [x] 3.3.7 Keep dashboard, pots, recurrence and questionnaire screens out of this domain.

### 3.4 Interface and copy

- [x] 3.4.1 Build mobile-first recording screens from shared components.
- [x] 3.4.2 Use approved brand colours and logo artwork. Do not use uncorrected tagline lockups.
- [x] 3.4.3 Show clear, actionable errors for invalid amounts, failed saves and unauthenticated access.
- [x] 3.4.4 Meet WCAG 2.1 AA targets, including labels, contrast and 44px tap targets.
- [x] 3.4.5 Keep recorded amounts distinct from suggested prices and from any claim that money has moved.

### 3.5 Verification

- [x] 3.5.1 Add Jest tests for amount handling, confirmed-price recording and recording helpers.
- [x] 3.5.2 Add tests for allowed and denied recording access.
- [x] 3.5.3 Run lint, Jest, typecheck and web build.
- [x] 3.5.4 Manually check recording, amount adjustment and failure states.
- [x] 3.5.5 Record results and propose tracker updates.

## 4. Test plan

### 4.1 Unit tests

- A recorded amount uses integer minor units.
- A missing price does not become zero unless the user enters zero.
- A recorded event keeps the richer snapshot.
- Recording helpers reject unauthenticated access.

### 4.2 Integration checks

- UI recording flows call `packages/data`, not Supabase directly.
- A signed-in user can manage only their own recorded events.
- Signed-out or other-user access is denied.

### 4.3 Manual testing

- Record an avoided purchase on a mobile viewport.
- Record a lower-cost alternative if that amount rule is confirmed.
- Adjust an amount before recording.
- Confirm catalogue browsing still does not record an event.
- Confirm copy does not claim that Unspent holds money.

### 4.4 Negative and edge cases

- Invalid or empty amount.
- Unauthenticated recording attempt.
- Network or save failure.
- Zero or negative difference: do not record an event, tell the user the amount is not a saving, and ask them to change the amounts.
- Repeat recording of the same item: ask the user to confirm, then allow the repeat event if they confirm.
- Retry of the same submission: keep the first confirmed recording and do not create a second event.

## 5. Verification record

Recording coding was authorised on 22 December 2026. The implementation is in place.

- Data tests: 19 suites, 82 tests passed. Full workspace Jest, typecheck, lint and web build passed.
- Development migrations `create_recorded_events` and `recorded_events_rls` are applied. RLS is enabled. `anon` cannot select. An owner can read their own events. Another authenticated identity sees none.
- Expo web checks on 22 December 2026: browsing KitKat 4 Finger did not record an event. An avoided purchase recorded £1.29 and was updated to £1.50. A repeat asked for confirmation before a second event was saved. A zero difference was refused with “This amount is not a saving. Change the amounts and try again.” A lower-cost KitKat saving of £0.79 was recorded only after the user confirmed a comparable quantity. Delete removed that event after confirmation. Copy states that Unspent does not hold funds. The temporary test user was removed afterwards.

## 6. Spec verification

After implementation, review the finished code against:

- [unspent_RECORDING_DOMAIN.md](unspent_RECORDING_DOMAIN.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) sections 4.1, 5.3, 6 and 7
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md) approved identity decisions
- RSD data-access, RLS, testing and accessibility constraints

Record any deviation. Do not invent remaining open rules.

## 7. Execution rule

Execute one task or sub-task at a time after approval. Do not start section 3 while section 2 remains incomplete.

## 8. Change history

| Version | Date | Change |
|---|---|---|
| 0.20 | 22 December 2026 | Recorded that the draft pricing catalogue specification does not change the approved recording snapshot rule. Recording coding remains unauthorised. |
| 0.21 | 22 December 2026 | Recorded the richer recording snapshot and the multipack rule. Recording coding remains unauthorised. |
| 0.22 | 22 December 2026 | Recorded owner authorisation to begin recording coding and the completed recording implementation. |
