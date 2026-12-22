# Unspent Dashboard Domain

**Version:** 0.7  
**Date:** 22 December 2026  
**Status:** Approved by the product owner on 22 December 2026. The section 6 implementation details are accepted. Dashboard coding is authorised. Confirmed period inputs are recorded. On 22 December 2026 the owner decided that dashboard periods use the user's device local timezone. Week start remains Monday. When a recorded event is created, updated or deleted, Unspent recalculates the applicable totals from the user's remaining confirmed events. The dashboard shows the current day, week, month and lifetime only. V1 shows recorded totals and allocated totals separately. An allocation does not create an additional unspent amount.

## 1. Purpose

This document specifies the real-time dashboard of recorded unspent totals (`US-F40`), personalised progress views (`US-F41`) and distinct recorded and allocated totals (`US-F42`, proposed).

It records confirmed product inputs, RSD engineering constraints, proposed details and open decisions. Proposed details and open decisions must not be treated as approved implementation rules.

## 2. Sources

Read with:

- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md): approved V1 baseline, `US-C06`, sections 4.1, 5.5, 6, 7 and 9, including remaining `US-D06` items.
- [unspent_PRODUCT_DESCRIPTION.md](unspent_PRODUCT_DESCRIPTION.md): product intent and no-custody constraint.
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md): approved identity and copy constraints. Personality and application UI typography remain proposed.
- [unspent_AUTHENTICATION_DOMAIN.md](unspent_AUTHENTICATION_DOMAIN.md): authenticated private workspace. Users see their data through the normal product UI, including the dashboard.
- [unspent_RECORDING_DOMAIN.md](unspent_RECORDING_DOMAIN.md): recording is implemented. Dashboard recalculation after correction is deferred until this domain is specified.
- [unspent_PROJECT_STATUS_TRACKER.md](unspent_PROJECT_STATUS_TRACKER.md): current permitted work.
- Root `.cursorrules`, `AGENTS.md`, and the RSD architecture, UX, data, testing and development guides.

## 3. Scope

### 3.1 In scope for this domain, once approved

- Showing recorded unspent totals for daily, weekly, monthly and lifetime periods, updated as records are confirmed (`US-F40`).
- Providing useful, personalised views of progress (`US-F41`, direction confirmed; detail proposed).
- Showing distinct totals for recorded and allocated amounts in V1 (`US-F42`).
- Recalculating dashboard totals after a recorded event is created, updated or deleted, once those rules are confirmed.
- Keeping a recorded total distinct from an allocated amount and any V2 bank transfer.
- Mobile-first dashboard screens for iOS and Android. Web remains secondary.
- Data access through `packages/data`. UI code must not call Supabase directly.

### 3.2 Deferred

- Allocation totals depend on the pots domain. Until pots exist, the dashboard can show recorded totals only.
- Eligible-to-transfer and confirmed transferred amounts apply in V2.

### 3.3 Out of scope

- Live catalogue search (`US-F15`). That later task is deferred.
- Questionnaire, recurrence, pots and encouragement implementation.
- Plus, bank-account connection and intra-bank transfers. Those are V2.
- Admin portal dashboard management, unless a later scope decision adds it.
- Inventing remaining `US-D06` period, timezone, historic-viewing or insight rules.

## 4. Confirmed inputs and constraints

| Source | Constraint |
|---|---|
| `US-C06` | Real-time dashboard showing daily, weekly, monthly and lifetime unspent amounts. |
| `US-F40` | Show recorded unspent totals for daily, weekly, monthly and lifetime periods, updated as records are confirmed. |
| `US-F41` | Provide useful, personalised views of progress and encourage intentional spending decisions. Direction is confirmed. Detail is proposed. |
| `US-F42` | Show distinct totals or status views for recorded and allocated amounts in V1. On 22 December 2026 the owner confirmed that V1 shows recorded totals and allocated totals separately. |
| `US-D06` | Reporting periods are daily, weekly, monthly and alltime. Week start is Monday. User timezone was recorded as "assume UTC, TBC, TBC". On 22 December 2026 the owner decided that dashboard periods use the user's device local timezone. Remaining period and insight items are TBC. |
| Recording | Recorded unspent amounts are stored as integer pence. An event date is today or earlier. Correction recalculation of dashboard totals is deferred until this domain is specified. |
| Requirements 2.1 | An amount recorded as unspent is not necessarily money saved in a bank account. |
| Requirements 5.5 | Proposed: recording or correcting an event updates the applicable totals without double counting. Goal allocations do not create additional unspent amounts. Empty, loading and failure states must not silently show misleading totals. |
| Brand | Do not claim that money has moved. Do not imply that Unspent holds money. |

## 5. Required behaviour

These behaviours follow confirmed requirements. Proposed details stay proposed until the owner confirms them.

### 5.1 Period totals

1. A signed-in user can see recorded unspent totals for daily, weekly, monthly and lifetime periods.
2. Totals update as records are confirmed.
3. The week starts on Monday.
4. Dashboard periods use the user's device local timezone.
5. Lifetime, recorded in `US-D06` as alltime, covers the user's confirmed recorded events.
6. Totals use the user's confirmed recorded amounts. They do not invent missing events.

### 5.2 Integrity

1. A recorded total is not a bank balance and must not be described as money held or transferred by Unspent.
2. A goal allocation must not create an additional unspent amount.
3. V1 shows recorded totals and allocated totals separately.
4. A network or state failure must not silently show misleading totals.
5. Empty and loading states are clear.

### 5.3 Correction recalculation

1. When a recorded event is created, updated or deleted, Unspent recalculates the applicable totals from the user's remaining confirmed events.
2. Recalculation must not double-count an event.

### 5.4 Timezone and remaining period items

1. Dashboard periods use the user's device local timezone.
2. The dashboard shows the current day, week, month and lifetime only. It does not add a separate history browser.
3. Remaining insight scope stays open.

## 6. Implementation details

These details were accepted by the product owner on 22 December 2026.

- Calculate dashboard totals from the authenticated user's recorded events through `packages/data`.
- Keep dashboard screens mobile-first, portrait-first, with labelled totals, 44px tap targets and readable errors.
- Use approved brand colours and logo artwork. Do not use uncorrected tagline lockups.
- Keep the current web placeholder as a secondary surface.

## 7. Remaining open items

Cursor must not invent the missing rules. Dashboard coding must not start while blocking items remain unresolved or unapproved.

| ID | Open item | Why it blocks this domain |
|---|---|---|
| US-D06 | Insight scope | Remaining insight items are TBC. Encouragement V1 does not include personalised insights. |
| US-F41 | Personalised progress detail | Direction is confirmed. V1 encouragement does not include personalised insights. Dashboard progress can show recorded and allocated totals. |

## 8. Data and security

Proposed data concepts. Schema changes still go through migrations after coding is authorised:

- Dashboard totals are derived from the authenticated user's recorded events. They are not a second store of unspent amounts unless an approved design requires a stored aggregate.
- RLS default is deny, then allow the owner.
- Allowed and denied access paths must both be tested.
- Schema changes go through `supabase/migrations`.
- Logs must not include secrets or unnecessary personal data.
- Immediate account deletion must remove the user's recorded events, so dashboard totals cannot remain.

## 9. User-facing constraints

- Mobile-first, portrait-first.
- UK English.
- Distinguish recorded totals from allocated amounts and from any claim that money has moved.
- Clear errors that say what happened and what the user can do next.
- Copy must follow the approved brand guidelines. Proposed personality and tone remain proposed.

## 10. Acceptance for implementation

Implementation may begin only when:

1. The product owner approves this specification, including the proposed details they accept.
2. Blocking open items in section 7 are resolved or explicitly deferred with a safe interim rule.
3. The companion summary and implementation tasks remain consistent with the approved specification.
4. The owner authorises coding for this domain.
5. The tracker records that authorisation.

This specification is approved. The section 6 implementation details are accepted. Dashboard coding is authorised.

## 11. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft dashboard domain specification created for review. Confirmed period inputs and Monday week start are recorded. Remaining `US-D06` items are not invented. Dashboard coding is not authorised. |
| 0.2 | 22 December 2026 | Recorded that dashboard periods use the user's device local timezone. Dashboard coding is not authorised. |
| 0.3 | 22 December 2026 | Recorded that dashboard totals are recalculated from the user's remaining confirmed events after create, update or delete. Dashboard coding is not authorised. |
| 0.4 | 22 December 2026 | Recorded that the dashboard shows the current day, week, month and lifetime only. Dashboard coding is not authorised. |
| 0.5 | 22 December 2026 | Recorded that V1 shows recorded totals and allocated totals separately. Dashboard coding is not authorised. |
| 0.6 | 22 December 2026 | Recorded owner approval of the dashboard domain specification and acceptance of the section 6 implementation details. Dashboard coding is not authorised. |
