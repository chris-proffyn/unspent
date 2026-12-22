# Unspent Recurrence Domain

**Version:** 0.6  
**Date:** 22 December 2026  
**Status:** Approved by the product owner on 22 December 2026. The section 6 implementation details are accepted. Recurrence coding is authorised. Confirmed inputs are recorded. On 22 December 2026 the owner decided that V1 recurring opportunities use daily, weekly and monthly frequencies. If a recurring prompt is missed, dismissed or declined, Unspent does not record a saving. The user can still record that item later as a normal event. The user chooses the due day and time when creating the opportunity, using the device local timezone. V1 always shows an in-app prompt and offers optional device notifications only after the user grants OS permission. Repeated confirmation of the same occurrence keeps the first confirmed recording. If a recurring occurrence is already confirmed and the user later records the same item separately, Unspent asks the user to confirm; if they confirm, the separate recording is allowed. V1 includes pause, change, discontinue and reminder-preference management. Quiet-time rules are not specified and must not be invented.

## 1. Purpose

This document specifies recurring savings opportunities (`US-F30`), prompts to confirm whether a recurring saving occurred (`US-F31`), and management of those opportunities and reminder preferences (`US-F32`, proposed).

It records confirmed product inputs, RSD engineering constraints, proposed details and open decisions. Proposed details and open decisions must not be treated as approved implementation rules.

## 2. Sources

Read with:

- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md): approved V1 baseline, `US-C05`, sections 4.2, 5.4, 7 and 9, including unanswered `US-D05`.
- [unspent_PRODUCT_DESCRIPTION.md](unspent_PRODUCT_DESCRIPTION.md): product intent and no-custody constraint.
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md): approved identity and copy constraints. Personality and application UI typography remain proposed.
- [unspent_USER_PROFILE_QUESTIONNAIRE.md](unspent_USER_PROFILE_QUESTIONNAIRE.md): approved frequency and reminder lists. Questionnaire implementation is a later domain.
- [unspent_AUTHENTICATION_DOMAIN.md](unspent_AUTHENTICATION_DOMAIN.md): authenticated private workspace. Settings may reserve a place for notification preferences without inventing `US-D05`.
- [unspent_CATALOGUE_DOMAIN.md](unspent_CATALOGUE_DOMAIN.md) and [unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md](unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md): catalogue items, standing prices and the proposal that a catalogue price change must not silently revise a configured opportunity.
- [unspent_RECORDING_DOMAIN.md](unspent_RECORDING_DOMAIN.md): recording is implemented. Recurring-event exclusion is deferred until this domain is specified.
- [unspent_PROJECT_STATUS_TRACKER.md](unspent_PROJECT_STATUS_TRACKER.md): current permitted work.
- Root `.cursorrules`, `AGENTS.md`, and the RSD architecture, UX, data, testing and development guides.

## 3. Scope

### 3.1 In scope for this domain, once approved

- Creating recurring savings opportunities based on user-defined habits (`US-F30`).
- Prompting the user to confirm whether a recurring saving occurred (`US-F31`).
- Managing, pausing, changing and discontinuing recurring opportunities and reminder preferences (`US-F32`).
- Recording a confirmed recurring saving through the approved recording rules.
- Keeping a recurring opportunity distinct from a recorded unspent amount, a later allocation, and any V2 bank transfer.
- Mobile-first recurrence screens for iOS and Android. Web remains secondary.
- Data access through `packages/data`. UI code must not call Supabase directly.

### 3.2 Deferred

- Questionnaire seeding of recurring opportunities. That depends on confirmed questionnaire answers and this domain's approved rules.
- Dashboard and pot updates after a confirmed recurring recording. Those belong to later domains.

### 3.3 Out of scope

- Live catalogue search (`US-F15`). That later task is deferred.
- Questionnaire screens, dashboard, pots and encouragement.
- Plus, bank-account connection and intra-bank transfers. Those are V2.
- Admin portal recurrence management, unless a later scope decision adds it.
- Inventing `US-D05` frequencies, schedules, notification channels, missed-occurrence policy or timezone rules.

## 4. Confirmed inputs and constraints

| Source | Constraint |
|---|---|
| `US-C05` | Configure recurring savings opportunities and prompt users to confirm that the saving was made. |
| `US-F30` | Create recurring savings opportunities based on user-defined habits. |
| `US-F31` | Prompt the user to confirm whether a recurring saving occurred. |
| `US-F32` | Manage, pause, change and discontinue recurring opportunities and reminder preferences. On 22 December 2026 the owner included these journeys in V1. |
| Requirements 4.2 | The user defines an item, usual amount and recurrence. Unspent prompts at the relevant occurrence. The user confirms the actual saving, adjusts the value or indicates it was not made. |
| `US-D05` | Recurrence frequencies, scheduling, notification preferences and missed or declined occurrence behaviour were unanswered. On 22 December 2026 the owner decided that V1 recurring opportunities use daily, weekly and monthly frequencies. If a recurring prompt is missed, dismissed or declined, Unspent does not record a saving. The user can still record that item later as a normal event. The user chooses the due day and time when creating the opportunity, using the device local timezone. V1 always shows an in-app prompt and offers optional device notifications only after the user grants OS permission. |
| Recording | Only a confirmed qualifying amount is recorded. Recurring-event exclusion is deferred until this domain is specified. |
| Questionnaire | Frequency bands and reminder preferences are approved as questionnaire lists. After user confirmation, answers may create recurring opportunities. Nothing is created without that confirmation. |
| Authentication | Recurring opportunities belong to the signed-in user. Notification preference rules stay open until `US-D05` is decided. |
| Brand | Recurring prompts must be non-judgemental. Do not use streak pressure. Do not imply that Unspent holds money. |

## 5. Required behaviour

These behaviours follow confirmed requirements. Proposed details stay proposed until the owner confirms them.

### 5.1 Creating an opportunity

1. A signed-in user can create a recurring savings opportunity based on a user-defined habit.
2. The user can choose a catalogue item, favourite, custom item or their own item.
3. V1 recurring opportunities use daily, weekly and monthly frequencies.
4. Creating an opportunity does not record an unspent amount.
5. A later catalogue price change must not silently revise a configured opportunity.

### 5.2 Confirmation

1. The user chooses the due day and time when creating the opportunity. Occurrences use the device local timezone.
2. Unspent always shows an in-app prompt at the relevant occurrence. Optional device notifications are offered only after the user grants OS permission.
3. The user can confirm the actual saving, adjust the value, or indicate that it was not made.
4. Only a confirmed qualifying amount is recorded, using the approved recording amount rules.
5. Notification delivery alone does not create a recorded unspent amount.
6. If a recurring prompt is missed, dismissed or declined, Unspent does not record a saving. The user can still record that item later as a normal event.
7. Repeated confirmation, delayed notifications and network retries keep the first confirmed recording for that occurrence and do not create a second event.
8. If a recurring occurrence for an item is already confirmed, and the user later records the same item separately, Unspent asks the user to confirm. If they confirm, the separate recording is allowed.

### 5.3 Management

1. The user can see the scheduled opportunity and confirm, adjust or decline the amount.
2. Notifications are non-judgemental, respect user preferences and can be disabled.
3. The user can pause, change and discontinue a recurring opportunity, and can manage reminder preferences.

### 5.4 Recurring-event exclusion

1. A confirmed recurring occurrence does not by itself block a later separate recording of the same item.
2. Unspent asks the user to confirm the separate recording. If they confirm, the separate recording is allowed.

## 6. Implementation details

These details were accepted by the product owner on 22 December 2026.

- Store recurring opportunities in the authenticated workspace, keyed to `auth.uid()`, with UUID keys and `created_at` / `updated_at`.
- Keep recurrence screens mobile-first, portrait-first, with labelled fields, 44px tap targets and readable errors.
- Use approved brand colours and logo artwork. Do not use uncorrected tagline lockups.
- Keep the current web placeholder as a secondary surface.

## 7. Remaining open items

Cursor must not invent the missing rules. Recurrence coding must not start while blocking items remain unresolved or unapproved.

| ID | Open item | Why it blocks this domain |
|---|---|---|
| US-D05 | Quiet times | Quiet-time rules are not specified. V1 uses disable and OS permission. Quiet times must not be invented. This does not block the approved specification. |

## 8. Data and security

Proposed data concepts. Schema changes still go through migrations after coding is authorised:

- Recurring opportunities and occurrence confirmations are user-owned, keyed to `auth.uid()`, with UUID keys and `created_at` / `updated_at`.
- RLS default is deny, then allow the owner.
- Allowed and denied access paths must both be tested.
- Schema changes go through `supabase/migrations`.
- Logs must not include secrets or unnecessary personal data.
- Immediate account deletion must remove the user's recurring opportunities.

## 9. User-facing constraints

- Mobile-first, portrait-first.
- UK English.
- Non-judgemental prompts. Do not use streak or failure language.
- A reminder preference is not OS notification permission.
- Do not imply that Unspent holds money.
- Copy must follow the approved brand guidelines. Proposed personality and tone remain proposed.

## 10. Acceptance for implementation

Implementation may begin only when:

1. The product owner approves this specification, including the proposed details they accept.
2. Blocking open items in section 7 are resolved or explicitly deferred with a safe interim rule.
3. The companion summary and implementation tasks remain consistent with the approved specification.
4. The owner authorises coding for this domain.
5. The tracker records that authorisation.

This specification is approved. The section 6 implementation details are accepted. Recurrence coding is authorised.

## 11. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft recurrence domain specification created for review. Confirmed `US-F30` and `US-F31` are recorded. Proposed details stay proposed. Open `US-D05` rules are not invented. Recurrence coding is not authorised. |
| 0.2 | 22 December 2026 | Recorded daily, weekly and monthly frequencies. A missed, dismissed or declined prompt does not record a saving. Recurrence coding is not authorised. |
| 0.3 | 22 December 2026 | Recorded that the user chooses the due day and time in the device local timezone, and that V1 uses an in-app prompt with optional device notifications after OS permission. Recurrence coding is not authorised. |
| 0.4 | 22 December 2026 | Recorded that repeated confirmation of the same occurrence keeps the first recording; a later separate recording of the same item asks for confirmation; and V1 includes pause, change, discontinue and reminder-preference management. Recurrence coding is not authorised. |
| 0.5 | 22 December 2026 | Recorded owner approval of the recurrence domain specification and acceptance of the section 6 implementation details. Recurrence coding is not authorised. |
