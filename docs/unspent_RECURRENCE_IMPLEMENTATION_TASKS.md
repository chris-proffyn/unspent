# Unspent Recurrence Implementation Tasks

**Version:** 0.7  
**Date:** 22 December 2026  
**Status:** Recurrence implementation is complete. Coding was authorised on 22 December 2026. Quiet times were not invented.

## 1. Sources

- [unspent_RECURRENCE_DOMAIN.md](unspent_RECURRENCE_DOMAIN.md)
- [unspent_RECURRENCE_DOMAIN_SUMMARY.md](unspent_RECURRENCE_DOMAIN_SUMMARY.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-F30`, `US-F31`, `US-F32`, `US-D05`
- [unspent_RECORDING_DOMAIN.md](unspent_RECORDING_DOMAIN.md)
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md)
- RSD architecture, data modelling, UX, testing and development guides

## 2. Preconditions

- [x] Product owner approves the recurrence domain specification.
- [x] The recurrence section 6 implementation details are accepted.
- [x] Blocking `US-D05` items are resolved or explicitly deferred with a safe interim rule.
- [x] Recurring-event exclusion is resolved: a later separate recording of the same item asks for confirmation.
- [x] `US-F32` management journeys are confirmed for V1.
- [x] Owner authorises implementation of this domain.

## 3. Implementation tasks

Do not start these tasks until section 2 is complete.

### 3.1 Data-access

- [x] 3.1.1 Add recurrence operations to `packages/data`. Keep UI free of direct Supabase calls.
- [x] 3.1.2 Record a confirmed occurrence through the approved recording rules.
- [x] 3.1.3 Fail clearly when a recurrence operation cannot be completed.

### 3.2 Schema and access control

- [x] 3.2.1 Add a migration for approved recurring-opportunity records.
- [x] 3.2.2 Enable RLS and owner-only policies for user-owned recurrence data.
- [x] 3.2.3 Document allowed and denied access paths.

### 3.3 Recurrence journeys

- [x] 3.3.1 Implement creating a recurring opportunity from a user-defined habit.
- [x] 3.3.2 Implement the confirmation prompt. Do not record an amount from notification delivery alone.
- [x] 3.3.3 Apply the approved missed, declined and duplicate-occurrence rules. Do not invent them.
- [x] 3.3.4 Keep dashboard, pots and questionnaire screens out of this domain.

### 3.4 Interface and copy

- [x] 3.4.1 Build mobile-first recurrence screens from shared components.
- [x] 3.4.2 Use approved brand colours and logo artwork. Do not use uncorrected tagline lockups.
- [x] 3.4.3 Show clear, actionable errors for failed saves and unauthenticated access.
- [x] 3.4.4 Meet WCAG 2.1 AA targets, including labels, contrast and 44px tap targets.
- [x] 3.4.5 Keep prompts non-judgemental and free of streak pressure.

### 3.5 Verification

- [x] 3.5.1 Add Jest tests for confirmation, non-recording of unconfirmed occurrences and recurrence helpers.
- [x] 3.5.2 Add tests for allowed and denied recurrence access.
- [x] 3.5.3 Run lint, Jest, typecheck and web build.
- [x] 3.5.4 Manually check create, prompt, confirm, adjust and decline.
- [x] 3.5.5 Record results and propose tracker updates.

## 4. Test plan

### 4.1 Unit tests

- Creating an opportunity does not record an unspent amount.
- An unconfirmed occurrence does not create a recorded amount.
- Recurrence helpers reject unauthenticated access.

### 4.2 Integration checks

- UI recurrence flows call `packages/data`, not Supabase directly.
- A signed-in user can manage only their own opportunities.
- Signed-out or other-user access is denied.

### 4.3 Manual testing

- Create a recurring opportunity.
- Confirm a saving at a prompt.
- Decline a prompt and confirm no amount is recorded.
- Confirm copy does not claim that Unspent holds money.

### 4.4 Negative and edge cases

- Unauthenticated recurrence attempt.
- Network or save failure.
- Repeated confirmation of the same occurrence, once the duplicate rule is confirmed.
- Missed or dismissed prompt, once the missed-occurrence rule is confirmed.

## 5. Verification record

On 22 December 2026 recurrence was implemented and verified. Jest covered due prompts, paused opportunities, stable occurrence keys, declining without recording, unauthenticated rejection and migration RLS. Live checks created a daily opportunity, declined one prompt without recording, confirmed another for £3.20, and dashboard recorded totals updated to £4.49. Questionnaire frequencies were not mapped onto daily, weekly or monthly schedules. Starting recurring opportunities are created by the user after choosing a due day and time.

## 6. Spec verification

After implementation, review the finished code against:

- [unspent_RECURRENCE_DOMAIN.md](unspent_RECURRENCE_DOMAIN.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) sections 4.2 and 5.4
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md) approved identity decisions
- RSD data-access, RLS, testing and accessibility constraints

Record any deviation. Do not invent remaining open rules.

## 7. Execution rule

Execute one task or sub-task at a time after approval. Do not start section 3 while section 2 remains incomplete.

## 8. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft recurrence implementation tasks created for review. Coding is not authorised. |
| 0.6 | 22 December 2026 | Recorded coding authorisation. |
| 0.7 | 22 December 2026 | Recorded completed recurrence implementation and verification. |
