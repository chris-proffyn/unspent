# Unspent User Profile Questionnaire

**Version:** 0.7  
**Date:** 22 December 2026  
**Status:** Owner decisions recorded on 22 December 2026. Include the questionnaire. User validation of completion time, abandonment and usefulness can happen later. Banking connection and payment settings are V2 Plus journeys. On 22 December 2026 the owner removed the Q2 purchase-selection cap. Q1 goals stay capped at three. On 22 December 2026 the owner decided that Q3 subscriptions are listed, not treated as a regular purchase. This is not an implementation specification.

## 1. Objective

Learn enough about the user's everyday spending habits, personal saving aims and preferred support to make Unspent relevant from their first session, without creating the experience of completing a financial assessment.

The questionnaire should be optional, progressively enrichable, mobile-first and designed for approximately 60–90 seconds on the quick path (an untested design target). The default flow uses six short screens, predominantly visual selections and quick taps. Optional details may extend the experience.

Use the approved identity and product positioning in `unspent_BRAND_GUIDELINES.md` and `unspent_PRODUCT_DESCRIPTION.md`. The questionnaire is a proposal for review alongside `unspent_PRODUCT_REQUIREMENTS.md`.

### Welcome screen (not a question)

**Let's make the little things add up.**

Tell us a little about you and we'll make Unspent more personal.

*You can skip anything and change your answers later.*

Primary action: **Let's go**  
Secondary action: **Skip for now**

## 2. Questionnaire

### Q1. What would you love to save for?

**Helper text:** Pick the things that matter to you.

**Control:** Visual multi-select tiles, up to three.

- A holiday
- A little treat
- A big purchase
- Time with family or friends
- An emergency cushion
- Something for my home
- A personal goal (add your own)
- Just see what adds up

**Optional, contextual follow-up:** For a selected goal, offer **Give it a name**, **Target amount** and **Target date**, all optional. Ask about one primary goal first; additional goals can be added later. Confirm before creating actual pots.

**Profile fields:** goal interests, primary goal, optional custom label, target amount, target date.

### Q2. Which little purchases could add up for you?

**Helper text:** Choose the ones you make regularly and might like to track.

**Control:** Visual catalogue tiles, multi-select.

- Coffee or drinks on the go
- Snacks and treats
- Lunch on the go
- Takeaways or meals out
- Social drinks
- Travel or taxis
- Shopping
- Entertainment
- Subscriptions
- Something else (add your own)
- Not sure yet

Use recognisable images and text labels. The selection is a starting point, not a judgement about what someone should or should not buy.

**Profile fields:** selected item/category identifiers and any custom item labels.

### Q3. What's your usual routine?

**Helper text:** A rough idea is fine.

For each selected habit, show a compact, editable card.

**Example:** ☕ Coffee on the go

**How often do you usually buy it?**
- Most days
- A few times a week
- Once a week
- A few times a month
- Occasionally
- It varies

**What does it normally cost?**
- Show a suitable local/default catalogue price when available.
- Let the user confirm it as their typical price, adjust it, or choose **Not sure**.
- If no reliable price is available, allow manual entry or **Not sure**. Never claim an unavailable price is accurate.

**What might you like to do?** (Optional single-choice per habit)
- Skip it sometimes
- Choose a lower-cost alternative
- Buy it less often
- Just keep track for now

**Subscriptions card:** Subscriptions are services someone sets up, and people often have more than one. Do not ask how often they buy a subscription or what one purchase normally costs. Ask which subscriptions they have. Offer the published catalogue subscription items, and allow adding their own names, including services that are not in the catalogue. Do not invent catalogue items. Optional saving choices for subscriptions:
- Reduce overall subscription spend
- Just keep track for now

Use a single compact step with repeatable cards; do not require answers for every selected habit. If Q2 is skipped or "Not sure yet", skip this screen.

**Profile fields per habit:** category/item, purchase frequency band, typical user-confirmed price in applicable currency (nullable), change preference, price provenance and confirmation state. For subscriptions, store the listed catalogue or custom subscription names instead of a purchase frequency or typical purchase price.

### Q4. When do these little purchases usually happen?

**Helper text:** Help us understand your everyday routine.

**Control:** Multi-select situation chips, optional.

- On my way to work or study
- During a break
- When I'm out and about
- While socialising
- In the evenings
- At weekends
- While browsing online
- No particular pattern

Don't request a workplace, address, precise location or actual transaction history.

**Profile fields:** self-reported spending contexts (initially global, with optional per-habit editing later).

### Q5. What would feel like a good week?

**Helper text:** Set a savings aim if you like. Every little bit counts.

**Control:** Single-select suggested amounts; localise to the approved launch currency.

Approved GBP options:

- £5
- £10
- £20
- £50
- My own amount
- No target yet

**Follow-up:** User can enter a custom positive amount. A weekly aim never implies they must spend less than they can comfortably afford.

Don't present a projected amount as a guarantee or derive it from unconfirmed frequency or price. Targets are optional and editable.

**Profile fields:** optional weekly unspent target amount and currency; target set/declined/unanswered state.

### Q6. How can we help you stay on track?

**Helper text:** We'll work around you.

**Control:** Single-select preference.

- A little daily nudge
- Remind me about my chosen routines
- A weekly check-in
- Just show me my progress
- No reminders, thanks

**Optional secondary preference:** What feels most motivating?

- Seeing my progress
- Getting closer to a goal
- Small celebrations
- New ideas for unspending
- Keep it simple

A preference is not notification permission. Explain the purpose of notifications and ask for OS permission separately, only when appropriate. Respect quiet times, pause/off settings and user control.

**Profile fields:** reminder preference, motivation preference(s), notification permission tracked separately from questionnaire choice.

## 3. Personalised completion

**You're off to a great start!**

Illustrative summary (render from actual answers only):

> You're saving for a holiday and getting the little things to add up. You've picked coffee and travel to track, with a weekly aim of £20.

**Primary action:** **Make my first unspent**  
**Optional action:** **Review my goals and favourites**

Offer to create user-approved starting favourites, goals and recurring opportunities based on the answers. Never automatically create a recurring schedule, claim a saving or enable notifications without the relevant confirmation and permission. Bank transfers are a V2 Plus journey and must not start from questionnaire answers.

If the questionnaire is skipped, start with the general Unspent experience. Don't fabricate profile answers, goals or habits.

## 4. Proposed UX principles

- Six short, skippable screens; dynamic questions only where relevant.
- Show simple progress (e.g. 2 of 6, adjusted when a step is skipped).
- Use everyday visual choices, the approved brand palette, readable labels, accessible touch targets and positive, friendly copy.
- Pre-fill only real catalogue defaults or previously confirmed preferences. Make defaults visibly provisional.
- Save progress, permit going back, and allow a user to resume, review, edit or remove answers.
- Ask for optional details after a first successful recording if the user prefers to start immediately.
- Never block core free tracking because a profile question is unanswered.
- Use inclusive, non-prescriptive framing; a purchase is not inherently wasteful and essential food, care and necessary travel must not be singled out as things to forgo.
- Treat all answers as self-reported estimates/preferences, not financial assessments or verified bank balances.

## 5. Proposed profile information and use

| Dimension | Data captured | Personalisation use |
|---|---|---|
| Saving aims | Goal category, custom label, optional target amount/date | Suggested goals, relevant progress feedback, personalised dashboard |
| Spending habits | Selected categories/items and custom labels | Suggested favourites, quicker item discovery, relevant examples |
| Spending frequency | Per-habit frequency band | Help suggest recurring opportunities for explicit user confirmation |
| Typical cost | User-confirmed estimate and currency, or unknown | Pre-fill amounts for review; never automatically record a saving |
| Preferred change | Skip sometimes, swap, less often, track only | Tailor optional examples and suggested recording flows |
| Spending context | Self-reported situation/time categories | Relevant, context-appropriate suggestions; never infer sensitive location |
| Weekly aim | Optional amount/currency | Optional progress visualisation and goal review |
| Engagement preferences | Reminder choice, motivation preference | Notification timing/type suggestions, feedback style and insight relevance |

The above describes product data concepts. Database schema, access controls, value cardinality, API contracts, validation and privacy/retention policies belong in an approved user-profile domain specification.

### Data minimisation and lifecycle

- Do not ask for income, bank balance, account numbers, debt, employment details, home address, health information or precise transaction history in initial onboarding.
- Banking connection and payment settings remain separate V2 Plus journeys, not questionnaire questions.
- Store only what a user voluntarily provides and needs to support the agreed experience. Missing/declined answers are valid states, not zero or negative answers.
- Allow users to review, edit and remove answers in their profile; avoid assuming that their spending patterns stay static.
- Explain in plain language how answers personalise their experience.
- Any new data source, profiling use, notification behaviour or privacy/retention requirement must be approved and validated before implementation.

## 6. Owner decisions

| Question | Decision | Status |
|---|---|---|
| 1. When does the questionnaire appear? | On first launch, and on later app launches, until the user answers the questions or dismisses the questionnaire. | Decided |
| 2. How many initial habits and goals, and where do suggestions come from? | Start with a maximum of 3 goals. Q2 habits have no selection cap. Suggestions come from the approved catalogue. | Decided |
| 3. Frequency, category taxonomy, launch currency, target amounts and reminder preferences | Approved as written in this document. Launch currency is GBP. | Decided |
| 4. Which answers may seed favourites, pots and recurring opportunities? | After the user confirms, questionnaire answers may create starting favourites, pots and recurring opportunities. Nothing is created without that confirmation. | Decided |
| 5. Motivational preferences and later profile completion | Later. Not part of the current questionnaire scope. | Deferred |
| 6. Validate completion time, abandonment and usefulness with users before V1 baseline | Include the questionnaire. Validation can happen later. | Decided |

## 7. Suggested validation

Measure questionnaire completion/skip rate, time to finish, abandonment per screen, answer edit rate, first recorded event, and whether personalised suggestions are actually useful. Do not set a mandatory completion target or disadvantage users who prefer not to answer.

