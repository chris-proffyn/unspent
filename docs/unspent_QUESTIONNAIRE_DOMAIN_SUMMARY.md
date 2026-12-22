# Unspent Questionnaire Domain Summary

**Version:** 0.7  
**Date:** 22 December 2026  
**Status:** Summary of the approved [unspent_QUESTIONNAIRE_DOMAIN.md](unspent_QUESTIONNAIRE_DOMAIN.md). The section 6 implementation details are accepted. Questionnaire coding is authorised. On 22 December 2026 the owner kept partial saving deferred for V1. Starting favourites may be created when the questionnaire is implemented. Starting pots and recurring opportunities wait until those domains are implemented. Q4 spending-context answers are stored only and are not used to personalise V1 screens. On 22 December 2026 the owner removed the Q2 habit-selection cap. Q1 goals stay capped at three. On 22 December 2026 the owner decided that Q3 subscriptions are listed from the catalogue, with custom names allowed.

## 1. What is to be built

Build the optional user-profile questionnaire.

This capability covers:

- Showing the questionnaire on first launch and later launches until the user answers or dismisses it.
- The approved six-screen questionnaire, including skip, resume, review and edit.
- Storing voluntary answers in the signed-in workspace.
- Offering, after confirmation, to create starting favourites, pots and recurring opportunities.
- Keeping questionnaire answers distinct from recorded unspent amounts.

It does not cover live catalogue search, recurrence implementation, dashboard, pots implementation, encouragement, Plus or bank transfers.

## 2. Sources and constraints

- Questionnaire decisions 1 to 6 in `unspent_USER_PROFILE_QUESTIONNAIRE.md`.
- Approved requirements: `US-D04` partial saving remains deferred. On 22 December 2026 the owner kept partial saving deferred for V1.
- Product description: Unspent never holds customer funds.
- Brand guidelines: approved name, tagline, palette and logo artwork. Personality and application UI typography remain proposed.
- Authentication domain: signed-in private workspace; UI must not call Supabase directly.
- RSD: RLS, migrations, no service-role keys in clients, Jest tests, mobile-first UX.
- Tracker: questionnaire coding remains blocked until this specification is approved and coding is authorised.

## 3. Task-level behaviour

1. A signed-in user can see the optional questionnaire until they answer or dismiss it.
2. The user can skip any question. Unanswered questions do not block core tracking.
3. The user can choose up to three goals. Q2 habits have no selection cap. Suggestions come from the approved catalogue.
4. Frequency, GBP weekly-aim and reminder lists are the approved lists.
5. A missing price is not presented as accurate.
6. If Subscriptions is selected, Q3 lists published catalogue subscription items and allows custom names. It does not ask purchase frequency or a typical purchase price. Optional saving choices are reduce overall subscription spend, or just keep track for now.
7. The user can review, edit or remove answers later.
8. After confirmation, answers may create starting favourites, pots and recurring opportunities. Nothing is created without that confirmation.
9. Starting favourites may be created when the questionnaire is implemented. Starting pots and recurring opportunities may be created only after those domains are implemented.
10. Creating those starting items does not record an unspent amount.
11. A reminder preference is not notification permission.
12. Partial saving stays deferred for V1. Recording continues without that flow.
13. One user cannot read or change another user's answers.
14. All Supabase access goes through `packages/data`.

## 4. Implementation details

These details were accepted by the product owner on 22 December 2026:

- Store questionnaire answers in the authenticated workspace.
- Mobile-first questionnaire screens using approved brand colours and logo artwork.

## 5. Blockers

Questionnaire coding must not start while these remain unresolved or unapproved:

- Owner authorisation to begin questionnaire coding.

## 6. Out of scope

- Live catalogue search (`US-F15`).
- Recurrence, dashboard, pots and encouragement implementation.
- V2 Plus and intra-bank transfers.
- Admin portal.
- Consumer web expansion.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft questionnaire domain summary created for review. Questionnaire coding is not authorised. |
| 0.2 | 22 December 2026 | Recorded that partial saving stays deferred for V1, and that starting pots and recurring opportunities wait until those domains are implemented. Questionnaire coding is not authorised. |
| 0.3 | 22 December 2026 | Recorded that Q4 spending-context answers are stored only and are not used to personalise V1 screens. Questionnaire coding is not authorised. |
| 0.4 | 22 December 2026 | Recorded owner approval of the questionnaire domain specification and acceptance of the section 6 implementation details. Questionnaire coding is not authorised. |
| 0.5 | 22 December 2026 | Recorded owner authorisation to begin questionnaire coding. |
| 0.6 | 22 December 2026 | Recorded the owner decision to remove the Q2 habit-selection cap. Q1 goals stay capped at three. |
| 0.7 | 22 December 2026 | Recorded the owner decision that Q3 subscriptions are listed from the catalogue, with custom names allowed. |
