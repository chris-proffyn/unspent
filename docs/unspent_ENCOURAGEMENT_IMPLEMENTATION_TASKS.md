# Unspent Encouragement Implementation Tasks

**Version:** 0.5  
**Date:** 22 December 2026  
**Status:** Encouragement implementation is complete. V1 includes reinforcement after a recording and nine labelled examples. Coding was authorised on 22 December 2026.

## 1. Sources

- [unspent_ENCOURAGEMENT_DOMAIN.md](unspent_ENCOURAGEMENT_DOMAIN.md)
- [unspent_ENCOURAGEMENT_DOMAIN_SUMMARY.md](unspent_ENCOURAGEMENT_DOMAIN_SUMMARY.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-F60`, `US-F61`, `US-D08`
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md)
- RSD architecture, data modelling, UX, testing and development guides

## 2. Preconditions

- [x] Product owner approves the encouragement domain specification.
- [x] The encouragement section 6 implementation details are accepted.
- [x] Blocking `US-D08` items are resolved or explicitly deferred with a safe interim rule.
- [x] V1 includes reinforcement after a recording and one illustrative example for each of the nine catalogue categories. Challenges and personalised insights are not in V1.
- [x] Owner authorises implementation of this domain.

## 3. Implementation tasks

Do not start these tasks until section 2 is complete.

### 3.1 Data-access

- [x] 3.1.1 Add encouragement operations to `packages/data` if user-owned state is required. Shared examples live in `packages/data`. No user-owned state was required.
- [x] 3.1.2 Fail clearly when encouragement content cannot be loaded.

### 3.2 Schema and access control

- [x] 3.2.1 Add a migration for any approved user-owned encouragement records. No user-owned encouragement records were required.
- [x] 3.2.2 Enable RLS and owner-only policies for user-owned encouragement data. No user-owned encouragement table was required.
- [x] 3.2.3 Document allowed and denied access paths.

### 3.3 Encouragement journeys

- [x] 3.3.1 Show positive reinforcement and helpful examples of everyday unspending opportunities.
- [x] 3.3.2 Show the approved insights and challenges. V1 does not include challenges or personalised insights.
- [x] 3.3.3 Keep examples from recommending that the user skip essential purchases.
- [x] 3.3.4 Keep questionnaire, recurrence, dashboard and pots screens out of this domain.

### 3.4 Interface and copy

- [x] 3.4.1 Build mobile-first encouragement screens from shared components.
- [x] 3.4.2 Use approved brand colours and logo artwork. Do not use uncorrected tagline lockups.
- [x] 3.4.3 Show clear, actionable errors for failed loads and unauthenticated access.
- [x] 3.4.4 Meet WCAG 2.1 AA targets, including labels, contrast and 44px tap targets.
- [x] 3.4.5 Keep encouragement copy positive, non-judgemental and free of claims that Unspent holds money.

### 3.5 Verification

- [x] 3.5.1 Add Jest tests for encouragement helpers and any user-owned state.
- [x] 3.5.2 Add tests for allowed and denied encouragement access.
- [x] 3.5.3 Run lint, Jest, typecheck and web build.
- [x] 3.5.4 Manually check examples, reinforcement and any approved challenges.
- [x] 3.5.5 Record results and propose tracker updates.

## 4. Test plan

### 4.1 Unit tests

- Encouragement helpers reject unauthenticated access where user-owned state exists.
- Example content does not invent a recorded amount.

### 4.2 Integration checks

- UI encouragement flows call `packages/data`, not Supabase directly.
- A signed-in user can manage only their own encouragement state.
- Signed-out or other-user access is denied.

### 4.3 Manual testing

- See examples of everyday unspending opportunities.
- Confirm copy does not shame purchases or claim that Unspent holds money.
- Confirm challenges, if included, can be skipped.

### 4.4 Negative and edge cases

- Unauthenticated encouragement attempt.
- Network or load failure.
- Empty encouragement state.

## 5. Verification record

On 22 December 2026 encouragement was implemented and verified. Jest covered the nine labelled examples and reinforcement copy. Lint, typecheck and web build passed. Live checks showed the examples and the reinforcement message after recording KitKat 2 Finger. Challenges and personalised insights were not added.

## 6. Spec verification

After implementation, review the finished code against:

- [unspent_ENCOURAGEMENT_DOMAIN.md](unspent_ENCOURAGEMENT_DOMAIN.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) section 5.7
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md) approved identity decisions
- RSD data-access, RLS, testing and accessibility constraints

Record any deviation. Do not invent remaining open rules.

## 7. Execution rule

Execute one task or sub-task at a time after approval. Do not start section 3 while section 2 remains incomplete.

## 8. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft encouragement implementation tasks created for review. Coding is not authorised. |
| 0.4 | 22 December 2026 | Recorded coding authorisation. |
| 0.5 | 22 December 2026 | Recorded completed encouragement implementation and verification. |
