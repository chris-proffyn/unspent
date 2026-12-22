# Unspent Dashboard Implementation Tasks

**Version:** 0.8  
**Date:** 22 December 2026  
**Status:** Dashboard implementation is complete. Totals are calculated from remaining confirmed events. Coding was authorised on 22 December 2026.

## 1. Sources

- [unspent_DASHBOARD_DOMAIN.md](unspent_DASHBOARD_DOMAIN.md)
- [unspent_DASHBOARD_DOMAIN_SUMMARY.md](unspent_DASHBOARD_DOMAIN_SUMMARY.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-F40`, `US-F41`, `US-F42`, `US-D06`
- [unspent_RECORDING_DOMAIN.md](unspent_RECORDING_DOMAIN.md)
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md)
- RSD architecture, data modelling, UX, testing and development guides

## 2. Preconditions

- [x] Product owner approves the dashboard domain specification.
- [x] The dashboard section 6 implementation details are accepted.
- [x] Blocking `US-D06` items are resolved or explicitly deferred with a safe interim rule.
- [x] Dashboard recalculation after recording corrections is resolved.
- [x] `US-F42` distinct recorded and allocated totals are confirmed for V1.
- [x] Owner authorises implementation of this domain.

## 3. Implementation tasks

Do not start these tasks until section 2 is complete.

### 3.1 Data-access and totals

- [x] 3.1.1 Add dashboard total operations to `packages/data`. Keep UI free of direct Supabase calls.
- [x] 3.1.2 Calculate daily, weekly, monthly and lifetime totals from confirmed recorded events.
- [x] 3.1.3 Apply the approved timezone and week-start rules. Do not invent them.
- [x] 3.1.4 Fail clearly when totals cannot be loaded. Do not show a misleading zero.

### 3.2 Schema and access control

- [x] 3.2.1 Add any approved dashboard schema only if a stored aggregate is required. No stored aggregate was required.
- [x] 3.2.2 Keep dashboard reads limited to the authenticated owner's recorded events.
- [x] 3.2.3 Document allowed and denied access paths.

### 3.3 Dashboard journeys

- [x] 3.3.1 Show daily, weekly, monthly and lifetime recorded totals.
- [x] 3.3.2 Update totals as records are confirmed, using the approved recalculation rule.
- [x] 3.3.3 Keep recorded totals distinct from allocated amounts.
- [x] 3.3.4 Keep questionnaire, recurrence, pots and encouragement screens out of this domain.

### 3.4 Interface and copy

- [x] 3.4.1 Build mobile-first dashboard screens from shared components.
- [x] 3.4.2 Use approved brand colours and logo artwork. Do not use uncorrected tagline lockups.
- [x] 3.4.3 Show clear, actionable errors for failed loads and unauthenticated access.
- [x] 3.4.4 Meet WCAG 2.1 AA targets, including labels, contrast and 44px tap targets.
- [x] 3.4.5 Keep dashboard copy from claiming that Unspent holds money.

### 3.5 Verification

- [x] 3.5.1 Add Jest tests for period totals, week start and correction recalculation.
- [x] 3.5.2 Add tests for allowed and denied dashboard access.
- [x] 3.5.3 Run lint, Jest, typecheck and web build.
- [x] 3.5.4 Manually check empty, loaded and failure states.
- [x] 3.5.5 Record results and propose tracker updates.

## 4. Test plan

### 4.1 Unit tests

- Daily, weekly, monthly and lifetime totals use confirmed recorded amounts.
- The week starts on Monday.
- A missing load does not become a silent zero total.
- Dashboard helpers reject unauthenticated access.

### 4.2 Integration checks

- UI dashboard flows call `packages/data`, not Supabase directly.
- A signed-in user can see only their own totals.
- Signed-out or other-user access is denied.

### 4.3 Manual testing

- Record an event and see the applicable totals update.
- Correct or delete an event and confirm totals follow the approved recalculation rule.
- Confirm copy does not claim that Unspent holds money.

### 4.4 Negative and edge cases

- Unauthenticated dashboard attempt.
- Network or load failure.
- Empty history.
- Event dated on a Monday week boundary, once timezone is confirmed.

## 5. Verification record

On 22 December 2026 the dashboard was implemented and verified. Jest covered Monday week start, distinct recorded and allocated totals, recalculation after a remaining-event change, unauthenticated rejection and load failure. Lint, typecheck and web build passed. Live checks showed recorded £1.29 and allocated £0.50 separately for the current day, week, month and lifetime.

## 6. Spec verification

After implementation, review the finished code against:

- [unspent_DASHBOARD_DOMAIN.md](unspent_DASHBOARD_DOMAIN.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) sections 5.5 and 6
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md) approved identity decisions
- RSD data-access, RLS, testing and accessibility constraints

Record any deviation. Do not invent remaining open rules.

## 7. Execution rule

Execute one task or sub-task at a time after approval. Do not start section 3 while section 2 remains incomplete.

## 8. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft dashboard implementation tasks created for review. Coding is not authorised. |
| 0.7 | 22 December 2026 | Recorded coding authorisation. |
| 0.8 | 22 December 2026 | Recorded completed dashboard implementation and verification. |
