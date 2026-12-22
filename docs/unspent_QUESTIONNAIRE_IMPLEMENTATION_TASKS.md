# Unspent Questionnaire Implementation Tasks

**Version:** 0.7  
**Date:** 22 December 2026  
**Status:** Plan for the approved questionnaire domain. The section 6 implementation details are accepted. Coding is authorised. On 22 December 2026 the owner kept partial saving deferred for V1. Starting favourites may be created when the questionnaire is implemented. Starting pots and recurring opportunities wait until those domains are implemented. On 22 December 2026 the owner removed the Q2 habit-selection cap. Q1 goals stay capped at three. On 22 December 2026 the owner decided that Q3 subscriptions are listed from the catalogue, with custom names allowed. Execute one task at a time after approval and coding authorisation.

## 1. Sources

- [unspent_QUESTIONNAIRE_DOMAIN.md](unspent_QUESTIONNAIRE_DOMAIN.md)
- [unspent_QUESTIONNAIRE_DOMAIN_SUMMARY.md](unspent_QUESTIONNAIRE_DOMAIN_SUMMARY.md)
- [unspent_USER_PROFILE_QUESTIONNAIRE.md](unspent_USER_PROFILE_QUESTIONNAIRE.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-D04`
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md)
- RSD architecture, data modelling, UX, testing and development guides

## 2. Preconditions

- [x] Product owner approves the questionnaire domain specification.
- [x] The questionnaire section 6 implementation details are accepted.
- [x] Blocking open items are resolved or explicitly deferred with a safe interim rule.
- [x] Questionnaire decisions 1 to 6 remain the confirmed inputs.
- [x] Partial saving stays deferred for V1. Recording continues without that flow.
- [x] Starting favourites may be created when the questionnaire is implemented. Starting pots and recurring opportunities wait until those domains are implemented.
- [x] Owner authorises implementation of this domain.

## 3. Implementation tasks

Do not start these tasks until section 2 is complete.

### 3.1 Data-access

- [x] 3.1.1 Add questionnaire operations to `packages/data`. Keep UI free of direct Supabase calls.
- [x] 3.1.2 Store answers as voluntary profile data. Do not treat a missing answer as zero.
- [x] 3.1.3 Fail clearly when a questionnaire operation cannot be completed.

### 3.2 Schema and access control

- [x] 3.2.1 Add a migration for approved questionnaire records.
- [x] 3.2.2 Enable RLS and owner-only policies for user-owned questionnaire data.
- [x] 3.2.3 Document allowed and denied access paths.

### 3.3 Questionnaire journeys

- [x] 3.3.1 Show the questionnaire on first launch and later launches until the user answers or dismisses it.
- [x] 3.3.2 Implement the approved six screens, skip, back, resume, review and edit.
- [x] 3.3.3 Keep unanswered questions from blocking core tracking.
- [x] 3.3.4 After confirmation only, offer to create starting favourites. Create starting pots and recurring opportunities only after those domains are implemented. Do not invent unresolved pot or recurrence rules.
- [x] 3.3.5 Keep partial saving out of recording for V1.

### 3.4 Interface and copy

- [x] 3.4.1 Build mobile-first questionnaire screens from shared components.
- [x] 3.4.2 Use approved brand colours and logo artwork. Do not use uncorrected tagline lockups.
- [x] 3.4.3 Show clear, actionable errors for failed saves and unauthenticated access.
- [x] 3.4.4 Meet WCAG 2.1 AA targets, including labels, contrast and 44px tap targets.
- [x] 3.4.5 Keep questionnaire copy from implying that Unspent holds money or that a purchase is inherently wasteful.

### 3.5 Verification

- [x] 3.5.1 Add Jest tests for skip, unanswered states and confirmation-gated seeding.
- [x] 3.5.2 Add tests for allowed and denied questionnaire access.
- [x] 3.5.3 Run lint, Jest, typecheck and web build.
- [x] 3.5.4 Manually check first launch, skip, resume, edit and confirmation.
- [x] 3.5.5 Record results and propose tracker updates.

## 4. Test plan

### 4.1 Unit tests

- A missing answer is stored as unanswered, not as zero.
- Seeding does not occur without confirmation.
- Questionnaire helpers reject unauthenticated access.

### 4.2 Integration checks

- UI questionnaire flows call `packages/data`, not Supabase directly.
- A signed-in user can manage only their own answers.
- Signed-out or other-user access is denied.

### 4.3 Manual testing

- See the questionnaire after first sign-in.
- Skip the questionnaire and continue to the workspace.
- Answer, resume and edit questions.
- Confirm that core tracking still works when questions are unanswered.

### 4.4 Negative and edge cases

- Unauthenticated questionnaire attempt.
- Network or save failure.
- Attempt to create favourites, pots or recurring opportunities without confirmation.

## 5. Verification record

Questionnaire coding was authorised on 22 December 2026. The implementation is in place.

- Data tests covered unanswered states, confirmation-gated seeding and unauthenticated rejection. Full workspace typecheck, lint and web build passed.
- Development migrations `create_questionnaire_responses` and `questionnaire_responses_rls` are applied. RLS is enabled.
- Expo web checks on 22 December 2026: the questionnaire appeared after first sign-in. Unanswered questions could be skipped. Completing the questionnaire and confirming starting favourites created a snacks favourite. No recorded event was created. Catalogue browsing still worked.
- On 22 December 2026 the Q2 habit-selection cap was removed. Data tests keep the three-goal cap and accept more than three habits. Workspace typecheck, lint and web build passed.
- On 22 December 2026 the Q3 subscriptions card was changed to list published catalogue subscription items and custom names. Purchase frequency and typical purchase price are not asked for subscriptions.

## 6. Spec verification

After implementation, review the finished code against:

- [unspent_QUESTIONNAIRE_DOMAIN.md](unspent_QUESTIONNAIRE_DOMAIN.md)
- [unspent_USER_PROFILE_QUESTIONNAIRE.md](unspent_USER_PROFILE_QUESTIONNAIRE.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md)
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md) approved identity decisions
- RSD data-access, RLS, testing and accessibility constraints

Record any deviation. Do not invent remaining open rules.

## 7. Execution rule

Execute one task or sub-task at a time after approval. Do not start section 3 while section 2 remains incomplete.

## 8. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft questionnaire implementation tasks created for review. Coding is not authorised. |
| 0.2 | 22 December 2026 | Recorded that partial saving stays deferred for V1, and that starting pots and recurring opportunities wait until those domains are implemented. Coding is not authorised. |
| 0.5 | 22 December 2026 | Recorded completed questionnaire implementation and verification. |
| 0.6 | 22 December 2026 | Recorded the owner decision to remove the Q2 habit-selection cap. Q1 goals stay capped at three. |
| 0.7 | 22 December 2026 | Recorded the owner decision that Q3 subscriptions are listed from the catalogue, with custom names allowed. |
