# Unspent Encouragement Domain Summary

**Version:** 0.4  
**Date:** 22 December 2026  
**Status:** Summary of the approved [unspent_ENCOURAGEMENT_DOMAIN.md](unspent_ENCOURAGEMENT_DOMAIN.md). The section 6 implementation details are accepted. Encouragement coding was authorised and the V1 encouragement domain is implemented.

## 1. What is to be built

Build positive reinforcement, examples of unspending, personalised insights and achievable challenges.

This capability covers:

- Positive reinforcement and helpful examples of everyday unspending opportunities (`US-F60`).
- Personalised savings insights and achievable challenges (`US-F61`), once the V1 set is confirmed.

It does not cover live catalogue search, questionnaire screens, recurrence, dashboard, pots, Plus or bank transfers.

## 2. Sources and constraints

- Approved requirements: `US-C08`, `US-F60`, `US-F61`. Specific mechanics are open. `US-D08` is TBC.
- Product description: insights, challenges and positive reinforcement.
- Brand guidelines: approved name, tagline, palette and logo artwork. Personality and application UI typography remain proposed.
- Questionnaire: motivational preferences are deferred.
- Authentication domain: signed-in private workspace; UI must not call Supabase directly.
- RSD: RLS, migrations, no service-role keys in clients, Jest tests, mobile-first UX.
- Tracker: encouragement coding remains blocked until this specification is approved and coding is authorised.

## 3. Task-level behaviour

1. Unspent provides positive reinforcement and helpful examples of everyday unspending opportunities.
2. Examples do not recommend foregoing essential food, healthcare or other necessary spending.
3. Reinforcement does not claim a guaranteed saving or that money has moved.
4. Insights and challenges are provided once the V1 set is confirmed.
5. Challenges, if included, are optional and user-controlled.
6. One user cannot read or change another user's encouragement state.
7. All Supabase access goes through `packages/data`.

## 4. Implementation details

These details were accepted by the product owner on 22 December 2026:

- Keep any user-owned encouragement state in the authenticated workspace.
- Mobile-first encouragement screens using approved brand colours and logo artwork.

## 5. Blockers

Encouragement coding was authorised on 22 December 2026. V1 reinforcement and examples are implemented. Challenges and personalised insights remain out of V1.

## 6. Out of scope

- Live catalogue search (`US-F15`).
- Questionnaire screens, recurrence, dashboard and pots.
- V2 Plus and intra-bank transfers.
- Admin portal.
- Consumer web expansion.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft encouragement domain summary created for review. Encouragement coding is not authorised. |
| 0.4 | 22 December 2026 | Recorded completed V1 encouragement implementation. |
