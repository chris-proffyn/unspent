# Unspent Questionnaire Domain

**Version:** 0.7  
**Date:** 22 December 2026  
**Status:** Approved by the product owner on 22 December 2026. The section 6 implementation details are accepted. Questionnaire coding is authorised. Confirmed questionnaire decisions are recorded. On 22 December 2026 the owner kept partial saving deferred for V1. After confirmation, starting favourites may be created when the questionnaire is implemented. Starting pots and recurring opportunities may be created only after those domains are implemented. Q4 spending-context answers are stored only and are not used to personalise V1 screens. On 22 December 2026 the owner removed the Q2 habit-selection cap. Q1 goals stay capped at three. On 22 December 2026 the owner decided that Q3 subscriptions are listed from the catalogue, with custom names allowed, and that the subscription saving choices are reduce overall subscription spend or just keep track for now.

## 1. Purpose

This document specifies the user-profile questionnaire domain. The questionnaire helps Unspent become relevant from the first session without becoming a financial assessment.

It records confirmed product inputs, RSD engineering constraints, proposed details and open decisions. Proposed details and open decisions must not be treated as approved implementation rules.

## 2. Sources

Read with:

- [unspent_USER_PROFILE_QUESTIONNAIRE.md](unspent_USER_PROFILE_QUESTIONNAIRE.md): questionnaire content and owner decisions 1 to 6.
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md): approved V1 baseline, `US-D04` partial saving, sections 5.3, 7 and 9.
- [unspent_PRODUCT_DESCRIPTION.md](unspent_PRODUCT_DESCRIPTION.md): product intent and no-custody constraint.
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md): approved identity and copy constraints. Personality and application UI typography remain proposed.
- [unspent_AUTHENTICATION_DOMAIN.md](unspent_AUTHENTICATION_DOMAIN.md): authenticated private workspace.
- [unspent_CATALOGUE_DOMAIN.md](unspent_CATALOGUE_DOMAIN.md) and [unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md](unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md): approved catalogue categories and Unspent-owned catalogue.
- [unspent_RECORDING_DOMAIN.md](unspent_RECORDING_DOMAIN.md): recording is implemented. Partial saving remains deferred until questionnaire and real-time questions are specified.
- [unspent_PROJECT_STATUS_TRACKER.md](unspent_PROJECT_STATUS_TRACKER.md): current permitted work.
- Root `.cursorrules`, `AGENTS.md`, and the RSD architecture, UX, data, testing and development guides.

## 3. Scope

### 3.1 In scope for this domain, once approved

- Showing the optional questionnaire on first launch and later launches until the user answers or dismisses it.
- The six approved questionnaire screens, including skip, back, resume, review and edit.
- Storing the user's voluntary answers in the authenticated workspace.
- Offering, after confirmation, to create starting favourites, pots and recurring opportunities from the answers.
- Keeping questionnaire answers distinct from recorded unspent amounts, allocations and any V2 bank transfer.
- Mobile-first questionnaire screens for iOS and Android. Web remains secondary.
- Data access through `packages/data`. UI code must not call Supabase directly.

### 3.2 Deferred

- Motivational preferences and later profile completion. Owner decision 5 deferred those.
- User validation of completion time, abandonment and usefulness. Owner decision 6 said validation can happen later.
- Partial saving based on questionnaire answers or real-time questions. On 22 December 2026 the owner kept partial saving deferred for V1. Recording continues without that flow.

### 3.3 Out of scope

- Live catalogue search (`US-F15`). That later task is deferred.
- Recurrence, dashboard, pots and encouragement implementation. Those domains have their own specifications.
- Plus, bank-account connection and intra-bank transfers. Those are V2. Questionnaire answers must not start a bank-transfer journey.
- Admin portal questionnaire management, unless a later scope decision adds it.
- Inventing partial-saving, pot-allocation or recurrence rules.

## 4. Confirmed inputs and constraints

| Source | Constraint |
|---|---|
| Questionnaire decision 1 | The questionnaire appears on first launch, and on later app launches, until the user answers the questions or dismisses the questionnaire. |
| Questionnaire decision 2 | Start with a maximum of 3 goals. Q2 habits have no selection cap. Suggestions come from the approved catalogue. |
| Questionnaire decision 3 | Frequency, category taxonomy, launch currency, target amounts and reminder preferences are approved as written. Launch currency is GBP. |
| Questionnaire decision 4 | After the user confirms, questionnaire answers may create starting favourites, pots and recurring opportunities. Nothing is created without that confirmation. |
| Questionnaire decision 5 | Motivational preferences and later profile completion are later work, not part of the current questionnaire scope. |
| Questionnaire decision 6 | Include the questionnaire. Validation of completion time, abandonment and usefulness can happen later. |
| Questionnaire sections 1 to 5 | The questionnaire is optional. Core tracking must not be blocked because a question is unanswered. Answers are self-reported preferences, not financial assessments. |
| `US-D04` | Partial saving based on questionnaire answers or real-time questions is deferred until those later domains are specified. On 22 December 2026 the owner kept partial saving deferred for V1. Recording continues without that flow. |
| Catalogue | Suggestions use the approved nine spending categories and the published Unspent catalogue. |
| Authentication | Questionnaire answers belong to the signed-in user. |
| Brand | Do not shame purchases or encourage skipping essential items. Do not imply that Unspent holds money. |

## 5. Required behaviour

These behaviours follow confirmed requirements and questionnaire decisions. Proposed details stay proposed until the owner confirms them.

### 5.1 Appearance and skip

1. After sign-in, Unspent can show the questionnaire on first launch and on later launches until the user answers or dismisses it.
2. The user can skip the questionnaire.
3. Skipping or leaving questions unanswered does not block catalogue browsing, recording or other approved V1 journeys.
4. If the questionnaire is skipped, Unspent starts with the general experience and does not invent profile answers, goals or habits.

### 5.2 Questions

1. The questionnaire uses the approved welcome screen and questions Q1 to Q6 in [unspent_USER_PROFILE_QUESTIONNAIRE.md](unspent_USER_PROFILE_QUESTIONNAIRE.md).
2. The user can select up to three goals. Q2 habits have no selection cap.
3. Habit suggestions come from the approved catalogue categories.
4. Frequency bands, GBP weekly-aim options and reminder preferences are the approved lists.
5. A typical price may be shown as a catalogue default or estimate. The user can confirm, adjust, enter a price, or choose not sure. An unavailable price is not presented as accurate.
6. The questionnaire does not ask for income, bank balance, account numbers, debt, employment details, home address, health information, precise location or transaction history.
7. If Subscriptions is selected, Q3 asks which subscriptions the user has. The user can choose published catalogue subscription items and add their own names. The subscriptions card does not ask purchase frequency or a typical purchase price. Optional subscription saving choices are reduce overall subscription spend, or just keep track for now.

### 5.3 Saving and later change

1. The user can go back, resume, review, edit or remove answers.
2. Missing or declined answers are valid states. They are not stored as zero or as a negative answer.
3. Answers stay in the authenticated user's private workspace.

### 5.4 Seeding after confirmation

1. After the user confirms, answers may create starting favourites, pots and recurring opportunities.
2. Nothing is created without that confirmation.
3. On 22 December 2026 the owner decided that starting favourites may be created when the questionnaire is implemented. Starting pots and recurring opportunities may be created only after those domains are implemented.
4. Creating a favourite, pot or recurring opportunity does not record an unspent amount.
5. Notification permission is separate from a reminder preference. A preference is not OS permission.
6. Bank transfers must not start from questionnaire answers.

### 5.5 Partial saving

1. `US-D04` allows a partial saving amount based on questionnaire answers or real-time questions.
2. On 22 December 2026 the owner kept partial saving deferred for V1. This draft does not invent those rules.
3. Recording continues without that partial-saving flow.

## 6. Implementation details

These details were accepted by the product owner on 22 December 2026.

- Store questionnaire answers in the authenticated workspace, keyed to `auth.uid()`, with UUID keys and `created_at` / `updated_at`.
- Keep questionnaire screens mobile-first, portrait-first, with labelled fields, 44px tap targets and readable errors.
- Use approved brand colours and logo artwork. Do not use uncorrected tagline lockups.
- Keep the current web placeholder as a secondary surface.

## 7. Remaining open items

Cursor must not invent the missing rules. Questionnaire coding must not start while blocking items remain unresolved or unapproved.

| ID | Open item | Why it blocks this domain |
|---|---|---|
| US-D05 | Reminder behaviour after a reminder preference is chosen | Recurrence and reminder rules are unanswered. Questionnaire implementation can store the preference without inventing reminder delivery. |

On 22 December 2026 the owner decided that Q4 spending-context answers are stored only and are not used to personalise V1 screens.

On 22 December 2026 the owner kept partial saving deferred for V1. Starting favourites may be created when the questionnaire is implemented. Starting pots and recurring opportunities may be created only after those domains are implemented.

## 8. Data and security

Proposed data concepts. Schema changes still go through migrations after coding is authorised:

- Questionnaire answers are user-owned, keyed to `auth.uid()`, with UUID keys and `created_at` / `updated_at`.
- RLS default is deny, then allow the owner.
- Allowed and denied access paths must both be tested.
- Schema changes go through `supabase/migrations`.
- Logs must not include secrets or unnecessary personal data.
- Immediate account deletion must remove the user's questionnaire answers.

## 9. User-facing constraints

- Mobile-first, portrait-first.
- UK English.
- Optional, skippable and editable.
- Do not block core tracking because a question is unanswered.
- Do not imply that Unspent holds money.
- Do not shame purchases or encourage skipping essential items.
- Copy must follow the approved brand guidelines. Proposed personality and tone remain proposed.

## 10. Acceptance for implementation

Implementation may begin only when:

1. The product owner approves this specification, including the proposed details they accept.
2. Blocking open items in section 7 are resolved or explicitly deferred with a safe interim rule.
3. The companion summary and implementation tasks remain consistent with the approved specification.
4. The owner authorises coding for this domain.
5. The tracker records that authorisation.

This specification is approved. The section 6 implementation details are accepted. Questionnaire coding is authorised.

## 11. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft questionnaire domain specification created for review. Confirmed questionnaire decisions are recorded. Proposed details stay proposed. Open items are not invented. Questionnaire coding is not authorised. |
| 0.2 | 22 December 2026 | Recorded that partial saving stays deferred for V1. Starting favourites may be created when the questionnaire is implemented. Starting pots and recurring opportunities wait until those domains are implemented. Questionnaire coding is not authorised. |
| 0.3 | 22 December 2026 | Recorded that Q4 spending-context answers are stored only and are not used to personalise V1 screens. Questionnaire coding is not authorised. |
| 0.4 | 22 December 2026 | Recorded owner approval of the questionnaire domain specification and acceptance of the section 6 implementation details. Questionnaire coding is not authorised. |
| 0.5 | 22 December 2026 | Recorded owner authorisation to begin questionnaire coding. |
| 0.6 | 22 December 2026 | Recorded the owner decision to remove the Q2 habit-selection cap. Q1 goals stay capped at three. |
| 0.7 | 22 December 2026 | Recorded the owner decision that Q3 subscriptions are listed from the catalogue, with custom names allowed. Subscription saving choices are reduce overall subscription spend or just keep track for now. |
