# Unspent Pots Domain

**Version:** 0.8  
**Date:** 22 December 2026  
**Status:** Approved by the product owner on 22 December 2026. The section 6 implementation details are accepted. Pots coding is authorised. Confirmed inputs are recorded. On 22 December 2026 the owner decided that the owner will decide the pot and allocation rules. Cursor must not invent them. The user manually allocates some or all of a recorded amount to one or more pots. Unallocated amounts remain identifiable. Allocations of an event must not exceed that event's amount. A pot has a user-chosen name, with optional target amount and optional target date. If a recorded event is deleted, its allocations are removed. If the amount is reduced below the allocated total, allocations are reduced so they do not exceed the new amount. If the amount increases, existing allocations stay unchanged. Allocations above a target are allowed. The user can edit and archive a pot. An archived pot keeps its history and cannot receive new allocations. Allocations are stored as integer pence. If a reduced event amount is allocated to more than one pot, Unspent asks the user which allocations to reduce. The user can move an allocation to another pot, provided the event's allocations still do not exceed the event amount.

## 1. Purpose

This document specifies personal savings pots or goals (`US-F50`), allocation of recorded unspent amounts (`US-F51`) and progress visualisation, editing and archiving (`US-F52`, proposed).

It records confirmed product inputs, RSD engineering constraints, proposed details and open decisions. Proposed details and open decisions must not be treated as approved implementation rules.

## 2. Sources

Read with:

- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md): approved V1 baseline, `US-C07`, sections 3.3, 4.3, 5.6, 6, 7 and 9. `US-D07` currently says "You can decide sensible logic for these".
- [unspent_PROJECT_STATUS_TRACKER.md](unspent_PROJECT_STATUS_TRACKER.md): `US-D07` pot and allocation logic was left for a later decision. Cursor must not invent those rules.
- [unspent_PRODUCT_DESCRIPTION.md](unspent_PRODUCT_DESCRIPTION.md): product intent and no-custody constraint.
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md): approved identity and copy constraints. Personality and application UI typography remain proposed.
- [unspent_USER_PROFILE_QUESTIONNAIRE.md](unspent_USER_PROFILE_QUESTIONNAIRE.md): after confirmation, answers may create starting pots. Nothing is created without that confirmation.
- [unspent_AUTHENTICATION_DOMAIN.md](unspent_AUTHENTICATION_DOMAIN.md): authenticated private workspace.
- [unspent_RECORDING_DOMAIN.md](unspent_RECORDING_DOMAIN.md): recording is implemented. Allocation recalculation after correction is deferred until this domain is specified.
- Root `.cursorrules`, `AGENTS.md`, and the RSD architecture, UX, data, testing and development guides.

## 3. Scope

### 3.1 In scope for this domain, once approved

- Creating personally meaningful savings pots or goals (`US-F50`).
- Defining how recorded unspent amounts are allocated to a pot or multiple pots (`US-F51`; allocation mechanics proposed).
- Visualising progress towards each pot and supporting editing or archiving a goal (`US-F52`).
- Keeping an allocated amount distinct from a recorded unspent amount and any V2 bank transfer.
- Recalculating allocations after a recorded event is created, updated or deleted, once those rules are confirmed.
- Mobile-first pot screens for iOS and Android. Web remains secondary.
- Data access through `packages/data`. UI code must not call Supabase directly.

### 3.2 Deferred

- Questionnaire seeding of starting pots. That depends on confirmed questionnaire answers and this domain's approved rules.
- Mapping virtual pots to real bank accounts. That is a V2 question and remains TBD.
- Transfer-eligible amounts. Those apply in V2.

### 3.3 Out of scope

- Live catalogue search (`US-F15`). That later task is deferred.
- Questionnaire, recurrence, dashboard and encouragement implementation.
- Plus, bank-account connection and intra-bank transfers. Those are V2.
- Admin portal pot management, unless a later scope decision adds it.
- Inventing `US-D07` pot structure, target, allocation, precision or account-mapping rules.

## 4. Confirmed inputs and constraints

| Source | Constraint |
|---|---|
| `US-C07` | Personal savings pots/goals and allocations of unspent amounts to them. |
| `US-F50` | Create personally meaningful savings pots/goals. |
| `US-F51` | Define how recorded unspent amounts are allocated to a pot or multiple pots. Allocation mechanics are proposed. |
| `US-F52` | Visualise progress towards each pot and support editing/archiving a goal. Status is proposed. |
| Requirements 3.3 | A savings pot represents a tracked goal or allocation within Unspent unless an explicitly approved integration maps it to a real bank account or bank feature. Creating a pot does not create a bank account. |
| Requirements 4.3 | The user defines a goal or pot, specifies an allocation or selects the pot for a recorded amount, and sees the recorded allocation and progress. The user can distinguish goal allocations from any later confirmed transfers. |
| Requirements 6 | An allocated amount is a recorded amount assigned to one or more personal savings goals under agreed rules. |
| `US-D07` in requirements | Confirm pot structure, targets, automatic/manual allocation rules, precision and account mapping. The recorded owner text is "You can decide sensible logic for these". On 22 December 2026 the owner decided that the user manually allocates some or all of a recorded amount to one or more pots. Unallocated amounts remain identifiable. Allocations of an event must not exceed that event's amount. |
| Tracker `US-D07` | Pot and allocation logic was left for a later decision. Cursor must not invent those rules. |
| Recording | Allocation recalculation after correction is deferred until this domain is specified. |
| Questionnaire | After user confirmation, answers may create starting pots. Nothing is created without that confirmation. |
| Brand | "Save it" means allocate to a goal in V1. Do not imply that Unspent holds money. |

### 4.1 Document conflict

The product requirements currently allow "sensible logic" for `US-D07`. The live tracker says pot and allocation logic was left for a later decision and must not be invented. These sources conflicted. On 22 December 2026 the owner decided that the owner will decide the pot and allocation rules. Cursor must not invent them. This draft does not choose pot rules. The owner must confirm the rules before this specification can be approved.

## 5. Required behaviour

These behaviours follow confirmed requirements. Proposed details stay proposed until the owner confirms them.

### 5.1 Creating a pot

1. A signed-in user can create a personally meaningful savings pot or goal.
2. A pot has a user-chosen name, with optional target amount and optional target date.
3. Creating a pot does not create a bank account.
4. Creating a pot does not record an unspent amount.
5. A pot does not imply that Unspent holds funds.

### 5.2 Allocation

1. The user manually allocates some or all of a recorded unspent amount to one or more pots.
2. Unallocated amounts remain identifiable.
3. Allocations of an event must not exceed that event's amount.
4. An allocation does not create an additional unspent amount.
5. An allocated amount is not a claim that money is present in a corresponding bank account.
6. Allocations above a target are allowed. Progress is shown.
7. Allocations are stored as integer pence.
8. The user can move an allocation to another pot, provided the event's allocations still do not exceed the event amount.

### 5.3 Proposed detailed rules

These remain proposed and are not chosen:

- The user can see progress without implying Unspent holds funds.
- Allocation and transfer ledgers are separate.

### 5.4 Correction recalculation

1. If a recorded event is deleted, its allocations are removed.
2. If the recorded amount is reduced below the allocated total, allocations are reduced so they do not exceed the new amount.
3. If that event is allocated to more than one pot, Unspent asks the user which allocations to reduce. Allocations are not reduced automatically.
4. If the recorded amount increases, existing allocations stay unchanged.

### 5.5 Edit and archive

1. The user can edit a pot.
2. The user can archive a pot.
3. An archived pot keeps its history and cannot receive new allocations.

## 6. Implementation details

These details were accepted by the product owner on 22 December 2026.

- Store pots and allocations in the authenticated workspace, keyed to `auth.uid()`, with UUID keys and `created_at` / `updated_at`.
- Store allocated amounts as integer pence.
- Keep pot screens mobile-first, portrait-first, with labelled fields, 44px tap targets and readable errors.
- Use approved brand colours and logo artwork. Do not use uncorrected tagline lockups.
- Keep the current web placeholder as a secondary surface.

## 7. Remaining open items

Cursor must not invent the missing rules. Pots coding must not start while blocking items remain unresolved or unapproved.

| ID | Open item | Why it blocks this domain |
|---|---|---|
| US-D07 | Owner-decided pot and allocation rules | On 22 December 2026 the owner decided that the owner will decide these rules. They are not yet confirmed. |
| US-D07 | Pot structure and targets | Confirmed: a user-chosen name, with optional target amount and optional target date. |
| US-D07 | Allocation model | Confirmed: manual allocation of some or all of a recorded amount to one or more pots. Unallocated amounts remain identifiable. Allocations must not exceed the event amount. |
| Account mapping | Mapping pots to real bank accounts | V2 question; remains TBD. |

## 8. Data and security

Proposed data concepts. Schema changes still go through migrations after coding is authorised:

- Pots and allocations are user-owned, keyed to `auth.uid()`, with UUID keys and `created_at` / `updated_at`.
- RLS default is deny, then allow the owner.
- Allowed and denied access paths must both be tested.
- Schema changes go through `supabase/migrations`.
- Logs must not include secrets or unnecessary personal data.
- Immediate account deletion must remove the user's pots and allocations.

## 9. User-facing constraints

- Mobile-first, portrait-first.
- UK English.
- Distinguish a recorded amount from an allocated amount.
- Do not imply that Unspent holds money or that a pot is a bank account.
- Copy must follow the approved brand guidelines. Proposed personality and tone remain proposed.

## 10. Acceptance for implementation

Implementation may begin only when:

1. The product owner approves this specification, including the proposed details they accept.
2. Blocking open items in section 7 are resolved or explicitly deferred with a safe interim rule.
3. The owner has confirmed the `US-D07` pot and allocation rules.
4. The companion summary and implementation tasks remain consistent with the approved specification.
5. The owner authorises coding for this domain.
6. The tracker records that authorisation.

This specification is approved. The section 6 implementation details are accepted. Pots coding is authorised.

## 11. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft pots domain specification created for review. Confirmed `US-F50` and `US-F51` are recorded. The `US-D07` conflict is recorded. Open pot rules are not invented. Pots coding is not authorised. |
| 0.2 | 22 December 2026 | Recorded that the owner will decide the pot and allocation rules. Cursor must not invent them. Pots coding is not authorised. |
| 0.3 | 22 December 2026 | Recorded manual allocation of some or all of a recorded amount to one or more pots. Unallocated amounts remain identifiable. Allocations must not exceed the event amount. Pots coding is not authorised. |
| 0.4 | 22 December 2026 | Recorded that a pot has a user-chosen name, with optional target amount and optional target date. Pots coding is not authorised. |
| 0.5 | 22 December 2026 | Recorded allocation handling after event update or delete, over-target allocations, and edit and archive. Pots coding is not authorised. |
| 0.6 | 22 December 2026 | Recorded integer-pence allocations, asking the user which allocations to reduce, and moving an allocation to another pot. Pots coding is not authorised. |
| 0.7 | 22 December 2026 | Recorded owner approval of the pots domain specification and acceptance of the section 6 implementation details. Pots coding is not authorised. |
