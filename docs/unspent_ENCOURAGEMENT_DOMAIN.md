# Unspent Encouragement Domain

**Version:** 0.4  
**Date:** 22 December 2026  
**Status:** Approved by the product owner on 22 December 2026. The section 6 implementation details are accepted. Encouragement coding is authorised. Confirmed product direction is recorded. On 22 December 2026 the owner decided that V1 includes positive reinforcement after a recording, plus one illustrative example for each of the nine catalogue categories. Examples are labelled as examples and are not advice to skip essential spending. V1 does not include challenges or personalised insights.

## 1. Purpose

This document specifies positive reinforcement and examples of everyday unspending (`US-F60`) and personalised savings insights and achievable challenges (`US-F61`).

It records confirmed product inputs, RSD engineering constraints, proposed details and open decisions. Proposed details and open decisions must not be treated as approved implementation rules.

## 2. Sources

Read with:

- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md): approved V1 baseline, `US-C08`, sections 5.7, 7 and 9. `US-D08` is TBC.
- [unspent_PRODUCT_DESCRIPTION.md](unspent_PRODUCT_DESCRIPTION.md): personalised savings insights, achievable challenges and positive reinforcement.
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md): approved identity and copy constraints. Personality and application UI typography remain proposed. `US-D08` also asks for brand personality, copy and final artwork as required.
- [unspent_USER_PROFILE_QUESTIONNAIRE.md](unspent_USER_PROFILE_QUESTIONNAIRE.md): motivational preferences are deferred.
- [unspent_AUTHENTICATION_DOMAIN.md](unspent_AUTHENTICATION_DOMAIN.md): authenticated private workspace.
- [unspent_RECORDING_DOMAIN.md](unspent_RECORDING_DOMAIN.md): recording is implemented.
- [unspent_PROJECT_STATUS_TRACKER.md](unspent_PROJECT_STATUS_TRACKER.md): current permitted work.
- Root `.cursorrules`, `AGENTS.md`, and the RSD architecture, UX, data, testing and development guides.

## 3. Scope

### 3.1 In scope for this domain, once approved

- Providing positive reinforcement and helpful examples of everyday unspending opportunities (`US-F60`).
- `US-F61` personalised savings insights and achievable challenges are deferred from V1.
- Keeping encouragement distinct from a recorded unspent amount, an allocation, and any V2 bank transfer.
- Mobile-first encouragement screens for iOS and Android. Web remains secondary.
- Data access through `packages/data`. UI code must not call Supabase directly.

### 3.2 Deferred

- Motivational preferences from the questionnaire. Owner decision 5 deferred those.
- Brand personality confirmation. Personality remains proposed.

### 3.3 Out of scope

- Live catalogue search (`US-F15`). That later task is deferred.
- Questionnaire, recurrence, dashboard and pots implementation.
- Plus, bank-account connection and intra-bank transfers. Those are V2.
- Admin portal content management, unless a later scope decision adds it.
- Inventing `US-D08` encouragement, challenge or personalisation rules.

## 4. Confirmed inputs and constraints

| Source | Constraint |
|---|---|
| `US-C08` | Encouragement, examples of unspending, personalised insights, achievable challenges and positive reinforcement. Product direction is confirmed. Specific mechanics are open. |
| `US-F60` | Provide positive reinforcement and helpful examples of everyday unspending opportunities. |
| `US-F61` | Provide personalised savings insights and achievable challenges. Product description direction is confirmed. Exact functionality is proposed. |
| `US-D08` | Confirm V1 encouragement, challenge and personalisation features. On 22 December 2026 the owner decided that V1 includes positive reinforcement after a recording, plus a small set of illustrative unspending examples. V1 does not include challenges or personalised insights. Brand personality remains proposed. |
| Product description | Unspent provides personalised savings insights, achievable challenges and positive reinforcement. |
| Requirements 3.3 | Unspent should not encourage skipping essential purchases or shame users for spending. |
| Requirements 5.7 | Proposed: feedback acknowledges small achievements and avoids guilt, pressure or claims of guaranteed savings. Examples are illustrative. Challenges are optional, user-controlled and achievable, with no financial penalties or coercive streak mechanics. The first-release set of content, challenge types and personalisation inputs requires approval. |
| Questionnaire | Motivational preferences are later work. |
| Brand | Do not shame purchases. Do not encourage skipping essential items. Personality remains proposed. Tagline lockups still need question-mark punctuation. |

## 5. Required behaviour

These behaviours follow confirmed requirements. Proposed details stay proposed until the owner confirms them.

### 5.1 Reinforcement and examples

1. Unspent provides positive reinforcement and helpful examples of everyday unspending opportunities.
2. Examples are illustrative. They do not recommend foregoing essential food, healthcare or other necessary spending.
3. V1 includes one illustrative example for each of the nine catalogue categories. Examples are labelled as examples:
   - Coffee or drinks on the go: make a drink at home instead of buying one on the go.
   - Snacks and treats: choose a smaller snack, or skip a discretionary treat.
   - Lunch on the go: take lunch from home instead of buying it on the go.
   - Takeaways or meals out: cook a meal instead of ordering a takeaway.
   - Social drinks: choose a lower-cost drink, or have a drink at home.
   - Travel or taxis: walk, cycle or take a bus instead of a taxi where that is safe and practical.
   - Shopping: wait before a discretionary purchase.
   - Entertainment: choose a lower-cost leisure option.
   - Subscriptions: review a subscription before it renews.
4. Reinforcement does not claim a guaranteed saving or that money has moved.

### 5.2 Insights and challenges

1. V1 does not include personalised savings insights or challenges.
2. `US-F61` remains a later capability.

### 5.3 Proposed detailed rules

These remain proposed:

- Feedback acknowledges small achievements and avoids guilt, pressure or claims of guaranteed savings.
- Challenges have no financial penalties or coercive streak mechanics.
- User preferences control reminders and encouragement notifications.

## 6. Implementation details

These details were accepted by the product owner on 22 December 2026.

- Keep any user-owned encouragement state in the authenticated workspace, keyed to `auth.uid()`, with UUID keys and `created_at` / `updated_at`.
- Keep encouragement screens mobile-first, portrait-first, with labelled content, 44px tap targets and readable errors.
- Use approved brand colours and logo artwork. Do not use uncorrected tagline lockups.
- Keep the current web placeholder as a secondary surface.

## 7. Remaining open items

Cursor must not invent the missing rules. Encouragement coding must not start while blocking items remain unresolved or unapproved.

| ID | Open item | Why it blocks this domain |
|---|---|---|
| US-D08 | Brand personality and copy | Personality remains proposed. Implementation can use approved identity and the RSD type scale. This does not block the approved specification. |
| Questionnaire | Motivational preferences | Deferred by owner decision 5. |

## 8. Data and security

Proposed data concepts. Schema changes still go through migrations after coding is authorised:

- Any user-owned encouragement state is keyed to `auth.uid()`, with UUID keys and `created_at` / `updated_at`.
- Shared example content, if stored, is not user-owned. Client apps must not write shared content unless an approved design allows it.
- RLS default is deny, then allow the owner for user-owned data.
- Allowed and denied access paths must both be tested.
- Schema changes go through `supabase/migrations`.
- Logs must not include secrets or unnecessary personal data.
- Immediate account deletion must remove the user's encouragement state.

## 9. User-facing constraints

- Mobile-first, portrait-first.
- UK English.
- Positive, non-judgemental copy.
- Do not encourage skipping essential purchases.
- Do not imply that Unspent holds money.
- Copy must follow the approved brand guidelines. Proposed personality and tone remain proposed.

## 10. Acceptance for implementation

Implementation may begin only when:

1. The product owner approves this specification, including the proposed details they accept.
2. Blocking open items in section 7 are resolved or explicitly deferred with a safe interim rule.
3. The companion summary and implementation tasks remain consistent with the approved specification.
4. The owner authorises coding for this domain.
5. The tracker records that authorisation.

This specification is approved. The section 6 implementation details are accepted. Encouragement coding is authorised.

## 11. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft encouragement domain specification created for review. Confirmed `US-F60` and `US-F61` direction are recorded. Open `US-D08` rules are not invented. Encouragement coding is not authorised. |
| 0.2 | 22 December 2026 | Recorded that V1 includes positive reinforcement after a recording and a small set of illustrative unspending examples. Challenges and personalised insights are not in V1. Encouragement coding is not authorised. |
| 0.3 | 22 December 2026 | Recorded one illustrative example for each of the nine catalogue categories. Recorded owner approval of the encouragement domain specification and acceptance of the section 6 implementation details. Encouragement coding is not authorised. |
