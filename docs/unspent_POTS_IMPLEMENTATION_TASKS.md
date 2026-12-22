# Unspent Pots Implementation Tasks

**Version:** 0.9  
**Date:** 22 December 2026  
**Status:** Pots implementation is complete. The approved allocation rules are in place. Coding was authorised on 22 December 2026.

## 1. Sources

- [unspent_POTS_DOMAIN.md](unspent_POTS_DOMAIN.md)
- [unspent_POTS_DOMAIN_SUMMARY.md](unspent_POTS_DOMAIN_SUMMARY.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-F50`, `US-F51`, `US-F52`, `US-D07`
- [unspent_RECORDING_DOMAIN.md](unspent_RECORDING_DOMAIN.md)
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md)
- RSD architecture, data modelling, UX, testing and development guides

## 2. Preconditions

- [x] Product owner approves the pots domain specification.
- [x] The pots section 6 implementation details are accepted.
- [x] The owner will decide the `US-D07` pot and allocation rules. Cursor must not invent them.
- [x] The owner has confirmed the `US-D07` pot and allocation rules.
- [x] Blocking `US-D07` items are resolved or explicitly deferred with a safe interim rule.
- [x] Allocation recalculation after recording corrections is resolved.
- [x] `US-F52` edit and archive journeys are confirmed for V1.
- [x] Owner authorises implementation of this domain.

## 3. Implementation tasks

Do not start these tasks until section 2 is complete.

### 3.1 Data-access

- [x] 3.1.1 Add pot and allocation operations to `packages/data`. Keep UI free of direct Supabase calls.
- [x] 3.1.2 Store allocated amounts as integer pence.
- [x] 3.1.3 Apply the approved allocation rules. Do not invent them.
- [x] 3.1.4 Fail clearly when a pot or allocation operation cannot be completed.

### 3.2 Schema and access control

- [x] 3.2.1 Add a migration for approved pot and allocation records.
- [x] 3.2.2 Enable RLS and owner-only policies for user-owned pot data.
- [x] 3.2.3 Document allowed and denied access paths.

### 3.3 Pot journeys

- [x] 3.3.1 Implement creating a personally meaningful pot or goal.
- [x] 3.3.2 Implement allocation of a recorded unspent amount using the approved rules.
- [x] 3.3.3 Keep creating a pot from creating a bank account or recording an unspent amount.
- [x] 3.3.4 Keep questionnaire, recurrence, dashboard and encouragement screens out of this domain.

### 3.4 Interface and copy

- [x] 3.4.1 Build mobile-first pot screens from shared components.
- [x] 3.4.2 Use approved brand colours and logo artwork. Do not use uncorrected tagline lockups.
- [x] 3.4.3 Show clear, actionable errors for failed saves and unauthenticated access.
- [x] 3.4.4 Meet WCAG 2.1 AA targets, including labels, contrast and 44px tap targets.
- [x] 3.4.5 Keep pot copy from implying that Unspent holds money or that a pot is a bank account.

### 3.5 Verification

- [x] 3.5.1 Add Jest tests for allocation limits, integer pence and pot helpers.
- [x] 3.5.2 Add tests for allowed and denied pot access.
- [x] 3.5.3 Run lint, Jest, typecheck and web build.
- [x] 3.5.4 Manually check create, allocate, progress and failure states.
- [x] 3.5.5 Record results and propose tracker updates.

## 4. Test plan

### 4.1 Unit tests

- Creating a pot does not record an unspent amount.
- An allocation does not create an additional unspent amount.
- Allocated amounts use integer pence.
- Pot helpers reject unauthenticated access.

### 4.2 Integration checks

- UI pot flows call `packages/data`, not Supabase directly.
- A signed-in user can manage only their own pots and allocations.
- Signed-out or other-user access is denied.

### 4.3 Manual testing

- Create a pot.
- Allocate a recorded amount, once the allocation rules are confirmed.
- Confirm copy does not claim that Unspent holds money.

### 4.4 Negative and edge cases

- Unauthenticated pot attempt.
- Network or save failure.
- Allocation that exceeds the recorded amount, once the over-allocation rule is confirmed.
- Update or delete of a recorded event that has an allocation, once the recalculation rule is confirmed.

## 5. Verification record

On 22 December 2026 pots were implemented and verified. Jest covered allocation helpers, integer pence, unauthenticated rejection and migration RLS. Lint, typecheck and web build passed. Live checks created a pot, allocated part of a recorded amount, showed progress, refused an over-allocation, renamed a pot and moved an allocation. Questionnaire confirmation can now create starting pots.

## 6. Spec verification

After implementation, review the finished code against:

- [unspent_POTS_DOMAIN.md](unspent_POTS_DOMAIN.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) sections 4.3, 5.6 and 6
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md) approved identity decisions
- RSD data-access, RLS, testing and accessibility constraints

Record any deviation. Do not invent remaining open rules.

## 7. Execution rule

Execute one task or sub-task at a time after approval. Do not start section 3 while section 2 remains incomplete.

## 8. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft pots implementation tasks created for review. Coding is not authorised. |
| 0.2 | 22 December 2026 | Recorded that the owner will decide the pot and allocation rules. Coding is not authorised. |
| 0.8 | 22 December 2026 | Recorded coding authorisation. |
| 0.9 | 22 December 2026 | Recorded completed pots implementation and verification. |
