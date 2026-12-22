# Unspent Product Requirements

**Version:** 0.1  
**Date:** 22 December 2026  
**Owner:** Product owner  
**Status:** Draft for product-owner review. Confirmed product inputs are distinguished from proposed requirements and open decisions. This document does not constitute approval to begin feature development.

## 1. Purpose and document authority

This document defines the proposed functional and non-functional scope for Unspent V1. It translates the product concept into testable requirements without prescribing implementation details.

Read alongside:

- [unspent_PRODUCT_DESCRIPTION.md](unspent_PRODUCT_DESCRIPTION.md): product mission, positioning and value proposition.
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md): agreed brand identity, design constraints and proposed personality/tone.
- [unspent_PROJECT_STATUS_TRACKER.md](unspent_PROJECT_STATUS_TRACKER.md): current project state, permitted work and delivery progress.
- The root `.cursorrules`, `AGENTS.md` and applicable RSD foundational documents.

The requirements define product scope; the tracker defines current work authorisation. The RSD engineering, security, accessibility and quality baseline remains binding. A proposal, example, technical assumption or unapproved decision below must not be treated as an approved requirement.

### Status convention

- **Confirmed input (C):** explicitly stated by the product owner or recorded in the existing product description.
- **Proposed detail (P):** suggested functional interpretation or acceptance detail, requiring review.
- **Open decision (O):** unresolved; clarify before implementing the affected capability.

A full V1 baseline and associated acceptance criteria require product-owner approval.

## 2. Product overview

**Product:** Unspent  
**Tagline:** Didn't spend it, See it, Save it.

Unspent is a mobile application for iOS and Android that makes money people consciously choose not to spend visible and helps turn those everyday choices into meaningful savings.

Unlike conventional budgeting products, which predominantly focus on completed expenditure, Unspent focuses on avoided purchases and lower-cost alternatives. It makes the cumulative value of these decisions tangible, supports personally meaningful goals, and offers optional bank-to-bank movement of the resulting amounts.

**Unspent never holds customer funds.** The intended paid-tier transfer model moves money between existing accounts owned by the user.

### 2.1 Product promise

| Step | User benefit |
|---|---|
| Didn't spend it | Recognise an everyday spending decision that was made differently. |
| See it | Record and visualise the amount not spent. |
| Save it | Allocate that amount to a personal goal and, where enabled, transfer money between existing accounts. |

An amount recorded as unspent is not necessarily money saved in a bank account. This distinction must be maintained throughout the product.

### 2.2 Objectives

- Make recording an unspent amount quick, intuitive and rewarding.
- Show the cumulative effect of small everyday spending choices.
- Help users build recurring intentional-spending habits.
- Connect unspent amounts to goals chosen by the user.
- Provide a differentiated paid-tier experience by enabling aggregated intra-bank transfers in V1.
- Preserve user control, transparency and trust, with no custody of funds.

### 2.3 Intended audience and launch assumptions

The primary audience is people who wish to make intentional everyday spending decisions and build towards savings goals without having to maintain a detailed expenditure budget.

Specific target segments, age eligibility, initial geography, launch currency and distribution strategy require confirmation. A UK-first, GBP-first release is a **proposed assumption** based on the stated £1.99 pricing; it must not be hard-coded before confirmation.

## 3. V1 scope

### 3.1 Confirmed product inputs

| ID | Capability | Status |
|---|---|---|
| US-C01 | Native/mobile application experience for iOS and Android. | C |
| US-C02 | Record an avoided everyday purchase or a lower-cost alternative. Provide intuitive visual item selection, including examples such as coffee, chocolate, drinks and travel. | C |
| US-C03 | Default item prices informed by Open Food Facts and Open Prices; users can adjust prices for local variation. | C |
| US-C04 | Identify and access favourite items. | C |
| US-C05 | Configure recurring savings opportunities and prompt users to confirm that the saving was made. | C |
| US-C06 | Real-time dashboard showing daily, weekly, monthly and lifetime unspent amounts. | C |
| US-C07 | Personal savings pots/goals and allocations of unspent amounts to them. | C |
| US-C08 | Encouragement, examples of unspending, personalised insights, achievable challenges and positive reinforcement. | C (product direction; specific mechanics open) |
| US-C09 | Paid Unspent Plus tier at £1.99 per month, connecting existing user-owned bank accounts and enabling transfers. | C |
| US-C10 | Intra-bank transfers are a V1 requirement and key differentiator. Accumulated amounts may be summarised/aggregated rather than initiating an individual transfer per recorded event. | C |
| US-C11 | Unspent never holds customer funds. | C |

### 3.2 Tier model

| Capability | Free | Unspent Plus (£1.99/month) |
|---|---|---|
| Record unspent events and adjust amounts | Included (proposed entitlement) | Included |
| Visual catalogue and favourites | Included (proposed entitlement) | Included |
| Recurring opportunities and confirmations | Included (proposed entitlement) | Included |
| Dashboard and personal goals/pots | Included (proposed entitlement) | Included |
| Encouragement, examples and insights/challenges | Included (proposed entitlement; limits TBD) | Included |
| Connect existing bank accounts for transfers | Not included | Included, subject to supported banks/eligibility |
| Aggregate and transfer eligible unspent amounts between existing accounts at the same bank | Not included | Included, subject to authorisation and technical availability |

**Confirmed:** paid-tier price, bank connectivity and intra-bank transfer USP.  
**Proposed:** detailed free/paid entitlements, limits and subscription lifecycle. No free trial, annual plan, minimum transfer, cadence, bank coverage or provider is assumed.

### 3.3 Initial boundaries

- V1 includes intra-bank transfers; it must not be reclassified as a post-V1 enhancement without approval.
- Cross-bank transfers, custody, Unspent-operated bank accounts or wallets, lending, investments, automated financial advice, transaction-analysis budgeting and bill switching are not approved V1 features.
- A savings pot represents a tracked goal/allocation within Unspent unless an explicitly approved integration maps it to a real bank account or bank feature. Creating a pot does not create a bank account.
- Web is secondary under the RSD foundation. A consumer web app, admin portal functionality and additional distribution channels require separate scope decisions.
- Unspent should not encourage skipping essential purchases or shame users for spending.

## 4. Core journeys

### 4.1 Record an everyday choice

1. The user identifies an item or activity they did not purchase, or a lower-cost alternative.
2. They choose an appropriate visual catalogue entry or their own item (manual entry proposed).
3. Unspent presents a default or previously personalised price where available.
4. The user confirms or adjusts the relevant amount and records the event.
5. The dashboard updates, and any configured allocation is reflected in the relevant pot.

For example, an avoided £3.20 coffee produces a recorded unspent amount of £3.20. Choosing an alternative costing £2.00 instead of £3.20 produces a recorded amount of £1.20. These are illustrations, not price data or requirements to forgo food or drink.

### 4.2 Confirm a recurring opportunity

1. The user defines an item, usual amount and recurrence.
2. Unspent prompts the user at the relevant occurrence.
3. The user confirms the actual saving, adjusts the value or indicates it was not made.
4. Only confirmed qualifying amounts are recorded; dismissal or missed confirmation must not claim a saving (proposed detailed rule).

### 4.3 Allocate to a goal

1. The user defines a goal/pot such as a holiday fund or new trainers.
2. The user specifies an allocation or selects the pot for a recorded amount.
3. Unspent displays the recorded allocation and progress.
4. The user can distinguish goal allocations from confirmed transfers.

### 4.4 Convert recorded amounts into actual bank transfers (Plus)

1. The user subscribes to Plus and connects eligible existing accounts with the supported bank/partner.
2. The user selects the source and destination account they own.
3. The user reviews the applicable transfer rules, permissions and aggregate amount.
4. Eligible amounts are grouped according to agreed transfer settings.
5. A supported, authorised payment mechanism requests the transfer at the appropriate time.
6. Unspent updates the transfer state using the applicable provider/bank result and clearly distinguishes pending, failed and confirmed status.

Aggregation and authorised automation are the intent. Exact frequency, consent model, payment method, bank coverage, eligibility, confirmation steps and failure handling must be validated before implementation.

## 5. Functional requirements and acceptance criteria

Each requirement below has a stable ID. Product-owner inputs are captured in the capability column; the detailed acceptance criteria and proposed behaviours require approval as part of the V1 baseline.

### 5.1 Account and settings

| ID | Requirement | Status |
|---|---|---|
| US-F01 | Support a private user workspace for personal records, preferences, goals and recurring opportunities. | P |
| US-F02 | Enable access to account settings, notification preferences, data controls and, where applicable, Plus and bank connectivity settings. | P |

Proposed acceptance criteria:

- Records and settings are associated with the authenticated user and cannot be accessed by another user.
- Core free tracking does not require a bank account connection.
- The user can understand and control enabled notification and banking functionality.
- Authentication methods, account creation, recovery and deletion flows require design and approval.

### 5.2 Item catalogue and prices

| ID | Requirement | Status |
|---|---|---|
| US-F10 | Present a visual catalogue of everyday items and activities suitable for recording unspent amounts. | C |
| US-F11 | Use Open Food Facts and Open Prices as sources of default item/pricing information where applicable and available. | C |
| US-F12 | Allow the user to adjust a default price to reflect actual/local pricing. | C |
| US-F13 | Allow saving, finding and removing favourite items. | C |
| US-F14 | Support a manual/custom item or value where an appropriate catalogue entry/price is unavailable. | P |

Proposed acceptance criteria:

- The user can identify an item using recognisable imagery plus accessible text labels.
- Suggested prices identify their nature as a default/estimate rather than a guaranteed local price.
- A user may edit a price before recording; an updated catalogue price does not retrospectively change confirmed historical values.
- If a pricing source has missing, stale or unsuitable information, the user can enter a price without being blocked.
- Data sources, localisation/coverage, currencies, permitted image use, licensing, attribution, update frequency and failure handling are verified before committing to a production integration.
- Favourites are available through a quick-access workflow.

### 5.3 Unspent events and amounts

| ID | Requirement | Status |
|---|---|---|
| US-F20 | Record a consciously avoided purchase or lower-cost alternative and the unspent amount. | C |
| US-F21 | Maintain a history of the user's confirmed recorded events. | P |
| US-F22 | Permit correction of records subject to agreed financial history and reconciliation rules. | P |

Proposed amount rules:

- Avoided purchase: unspent = expected spend minus actual spend, where actual spend is zero.
- Lower-cost alternative: unspent = expected spend minus actual spend, where the difference is positive.
- Validate currency and amount input, use integer minor units (e.g. pence) or another approved exact monetary representation, and avoid floating-point rounding errors.
- Do not create a positive saving when actual spend equals or exceeds expected spend. The UI handling of zero/negative differences is TBD.
- A recorded event has an identifiable date/time, currency, original calculation inputs and confirmed unspent amount. Store enough price provenance to explain the value.
- A proposed, unconfirmed recurring event must not count as a confirmed amount.
- Duplicate submissions and retries must not create duplicate events.
- Corrections must recalculate affected dashboard and allocation totals under agreed rules; confirmed bank transfers cannot be rewritten as if they had not occurred.
- The policy for backdating, deletion, adjustments and events linked to submitted/settled transfers is open.

### 5.4 Recurrence and reminders

| ID | Requirement | Status |
|---|---|---|
| US-F30 | Create recurring savings opportunities based on user-defined habits. | C |
| US-F31 | Prompt the user to confirm whether a recurring saving occurred. | C |
| US-F32 | Manage, pause, change and discontinue recurring opportunities and reminder preferences. | P |

Proposed acceptance criteria:

- The user can see the scheduled opportunity and confirm, adjust or decline the amount.
- Only an explicit confirmation creates a recorded unspent amount; notification delivery alone does not.
- Repeated confirmation, delayed notifications and network retries do not create duplicate entries for the same occurrence.
- Notifications are non-judgemental, respect user preferences and can be disabled.
- Supported recurrences, schedules, notification channels, missed occurrence policy and timezone rules require approval.

### 5.5 Dashboard and insights

| ID | Requirement | Status |
|---|---|---|
| US-F40 | Show recorded unspent totals for daily, weekly, monthly and lifetime periods, updated as records are confirmed. | C |
| US-F41 | Provide useful, personalised views of progress and encourage intentional spending decisions. | C (direction; detail P) |
| US-F42 | Show distinct totals or status views for recorded, allocated, eligible-to-transfer and confirmed transferred amounts whenever applicable. | P (required for transparent experience) |

Proposed acceptance criteria:

- Recording or correcting an event updates the applicable totals consistently without double counting.
- Period definitions and user timezone are consistent. Week start, historic period viewing and backdating remain open decisions.
- Goal allocations do not create additional unspent amounts.
- Confirmed transfer amounts are not presented as additional recorded unspent gains.
- Empty and loading states are clear, and a network/state failure does not silently show misleading totals.
- Copy uses approved product terminology and does not claim that money has moved until the bank/provider confirms the relevant status.

### 5.6 Savings pots/goals and allocations

| ID | Requirement | Status |
|---|---|---|
| US-F50 | Create personally meaningful savings pots/goals. | C |
| US-F51 | Define how recorded unspent amounts are allocated to a pot or multiple pots. | C (allocation mechanics P) |
| US-F52 | Visualise progress towards each pot and support editing/archiving a goal. | P |

Proposed acceptance criteria:

- A pot has a user-chosen name and, optionally, a target amount/date if approved.
- The user can allocate an amount and see progress without implying Unspent holds funds.
- Total allocations of an event must not exceed that event's available unspent amount.
- Unallocated amounts remain identifiable. Allocation and transfer ledgers are separate.
- Allocation rules, automatic/manual split model, rounding, priority, treatment of overfunded goals, reallocation and removal are open.
- A recorded allocation is not a claim that money is present in a corresponding bank account; V1 mapping of multiple virtual goals to actual bank accounts is TBD.

### 5.7 Encouragement, examples and challenges

| ID | Requirement | Status |
|---|---|---|
| US-F60 | Provide positive reinforcement and helpful examples of everyday unspending opportunities. | C |
| US-F61 | Provide personalised savings insights and achievable challenges. | C (product description direction; exact functionality P) |

Proposed acceptance criteria:

- Feedback acknowledges small achievements and avoids guilt, pressure or claims of guaranteed savings.
- Examples are illustrative and do not recommend foregoing essential food, healthcare or other necessary spending.
- Challenges are optional, user-controlled and achievable, with no financial penalties or coercive streak mechanics.
- User preferences control reminders and encouragement notifications.
- The first-release set of content, challenge types and personalisation inputs requires approval.

### 5.8 Plus subscription and entitlement

| ID | Requirement | Status |
|---|---|---|
| US-F70 | Offer a paid Unspent Plus tier at £1.99/month for connected-account transfer functionality. | C |
| US-F71 | Clearly explain the paid tier, current price, entitlement status and management/cancellation process. | P |
| US-F72 | Enforce tier entitlements server-side and handle changes to entitlement without compromising the user's historical records. | P |

Proposed acceptance criteria:

- The price and applicable subscription terms are presented accurately before purchase.
- Active Plus entitlement is verified before initiating a new Plus-only transfer.
- Records of earlier confirmed events, allocations and transfers remain distinguishable after cancellation or expiry.
- Billing channel, entitlement verification, taxation, trial policy, refund handling, downgrade handling and any usage limits must be confirmed.

### 5.9 Open Banking: account connection and intra-bank transfers

| ID | Requirement | Status |
|---|---|---|
| US-F80 | Allow eligible Plus users to connect existing accounts they own, to support transfers from one account (e.g. current) to another (e.g. savings). | C |
| US-F81 | Support intra-bank transfers in V1 as a primary product differentiator. | C |
| US-F82 | Aggregate eligible recorded unspent amounts for transfer rather than requiring a separate event-level bank transaction. | C |
| US-F83 | Initiate transfers using a supported, authorised payment mechanism; Unspent never holds customer funds. | C (provider/flow P) |
| US-F84 | Display and reconcile actual transfer outcomes and ensure an amount is not inadvertently transferred more than once. | P |
| US-F85 | Allow the user to manage bank connection/consent and authorisation settings, pause automation, and understand pending activity. | P |

Proposed acceptance criteria and hard safeguards for review:

- Only supported, eligible, user-owned source and destination accounts may be selected, at the same bank for approved V1 scope.
- Unspent does not collect money into a custodial account, pooled balance or internal wallet.
- The UI distinguishes a connected account from a payment authorisation; connection alone is not sufficient permission to move money.
- The user can understand the planned aggregate, source, destination and transfer terms before enabling the applicable transfer flow.
- Transfer initiation must follow the partner/bank's actual supported and authorised payment journey, including any consent, confirmation or renewed authorisation it requires. Do not assume uninterrupted or unrestricted automatic payment capability.
- Only eligible confirmed recorded amounts are included under the agreed policy; track which events or remaining portions are associated with each transfer batch.
- Idempotency/reconciliation prevents duplicate requests or double application of successful transfers; retries or uncertain responses do not silently initiate another payment.
- A transfer has explicit status; for example, scheduled/created, authorisation required, pending, confirmed successful, failed, cancelled or indeterminate, depending on provider semantics. No success is claimed based solely on submission.
- Failed, refused or indeterminate transfers leave the recorded unspent history intact and present safe, truthful next steps.
- Pausing/disconnecting or ending Plus prevents new unauthorised initiation; treatment of already-authorised/pending transfers must be defined in accordance with the provider flow.
- Any fund movement depends on eligible accounts and the provider/bank rules. Do not guarantee availability, completion times, coverage or successful transfer of every amount recorded.

**V1 feasibility gate:** evaluate supported intra-bank payment models, authorisation/consent requirements, own-account support, availability and coverage, transaction costs, sustainable economics, provider contracts, relevant regulatory responsibilities and security/privacy controls. Verify all of these with current authoritative documentation, provider sandbox testing and appropriate professional review before any live payment implementation. If the proposed automated model is not feasible, report concrete alternatives and obtain a product-owner decision; do not quietly remove the V1 differentiator or switch to a custodial model.

## 6. Financial information and terminology

These distinct records are necessary to make the product proposition accurate:

| Concept | Meaning |
|---|---|
| Suggested price | A reference/default amount; may be edited. |
| Recorded unspent amount | The user's confirmed amount not spent, or difference from a lower-cost alternative. It is not a bank balance. |
| Allocated amount | A recorded amount assigned to one or more personal savings goals under agreed rules. |
| Transfer-eligible amount | A confirmed amount (or portion) meeting the user's settings and agreed payment rules, not already reserved/transferred. |
| Transfer batch | A proposed or submitted aggregate associated with identifiable event portions and a selected account route. |
| Confirmed transferred amount | Money confirmed as moved according to the applicable provider/bank status. It is not additional recorded unspent income. |

Detailed entity schemas, state machines, allocation/eligibility formulae, history corrections and reconciliation strategy belong in approved domain specifications. The above terms are product semantics, not a prescribed database design.

## 7. Non-functional requirements and constraints

| ID | Area | Requirement |
|---|---|---|
| US-N01 | UX | Mobile-first portrait experience; prioritise a short, clear record-an-unspent-event journey. Apply RSD component-first and accessibility guidance. |
| US-N02 | Brand | Follow the approved decisions in the brand guidelines (palette, tagline and concept). Proposed personality, typography and logo artwork require explicit approval before being treated as final. |
| US-N03 | Accessibility | Target WCAG 2.1 AA per the RSD baseline; recognise images with text, use accessible controls, clear status feedback and validate actual contrast and interaction states. |
| US-N04 | Data integrity | Exact monetary representation, consistent aggregate calculations, isolation between users, reliable record/transfer de-duplication and explainable adjustments. |
| US-N05 | Security | Follow RSD authentication, data-access abstraction, least privilege, RLS, secret handling, secure provider integrations and environment separation. Verify payment/connection-specific security design before live use. |
| US-N06 | Privacy | Minimise data collection, make purposes/permissions clear and define user data access/deletion/retention, logging and provider data handling before production use. |
| US-N07 | Reliability | Clear actionable failures; no silent loss or false payment success. Define synchronisation, retry, uncertain payment state and recovery policies. |
| US-N08 | Performance | Responsive item discovery, recording and dashboard feedback; quantitative latency/availability targets to be agreed with measured baselines. |
| US-N09 | Testability | Deterministic tests for amount calculations, periods, recurrence, allocation, entitlements and transfer-state handling; provider sandbox/negative-case tests; accessibility checks; CI quality gates. |
| US-N10 | Governance | No new architectural stack, real payment implementation or unapproved scope without authorised design and verification. Maintain the no-custody constraint. |

These are proposed acceptance-oriented requirements except where the underlying RSD or confirmed product constraints already apply. Do not assume regulatory approval, payment-provider capability, public-data licensing or bank coverage. Verify those dependencies in dedicated discovery work.

## 8. Proposed success measures

The following are suggested product metrics, not committed targets:

- Activation: users recording their first unspent event.
- Recording engagement: proportion of active users recording confirmed events; time to record.
- Habit engagement: recurring opportunities configured and completed/confirmed.
- Goal engagement: users with an active pot and allocated progress.
- Retention: returning users over agreed time windows.
- Plus adoption and bank connection completion.
- Transfer funnel: eligible amounts, authorisation, confirmed execution, failed/uncertain outcomes and reconciliation accuracy.
- User trust: clarity of recorded versus transferred amounts, support/complaint reasons.

Never misrepresent recorded unspent amounts as money in a bank account. Define metrics, denominators, events, privacy constraints and targets prior to production instrumentation.

## 9. Decisions and dependencies

| ID | Decision required | Why / affected requirements |
|---|---|---|
| US-D01 | Confirm launch geography, currency, age eligibility and target audience. | Local pricing, banking eligibility, privacy/UX, all amount handling. |
| US-D02 | Confirm V1 tier entitlements, subscription lifecycle, billing channel, limits and commercial economics. | US-F70–72; paid-transfer viability. |
| US-D03 | Confirm catalogue categories, visual content strategy, default-price derivation and manual item fallback; verify Open Food Facts/Open Prices data quality and rights. | US-F10–14. |
| US-D04 | Confirm event date/backdating, editing/deletion, partial-saving and duplicate/adjustment rules. | US-F20–22, dashboard, pots and transfers. |
| US-D05 | Confirm recurrence frequencies, scheduling, notification preferences and missed/declined occurrence behaviour. | US-F30–32. |
| US-D06 | Confirm reporting period boundaries, timezone and dashboard/insight scope. | US-F40–42. |
| US-D07 | Confirm pot structure, targets, automatic/manual allocation rules, precision and account mapping. | US-F50–52, US-F82. |
| US-D08 | Confirm V1 encouragement, challenge and personalisation features. Approve brand personality, copy and final artwork as required. | US-F60–61, US-N02. |
| US-D09 | Evaluate provider and intra-bank transfer feasibility, supported-account policy, authorisation/consent and permitted automation. | V1 critical dependency, US-F80–85. |
| US-D10 | Confirm aggregation cadence, minimum/maximum amounts (if any), eligible amount policy, user controls, retry/failure/reconciliation and pending-state handling. | V1 critical dependency, US-F82–85. |
| US-D11 | Confirm authentication/account lifecycle, privacy/security requirements, production operational controls, and required legal or regulatory review. | US-F01–02, US-F70–85, US-N05–10. |
| US-D12 | Agree quantitative success measures, accessibility verification, performance expectations and launch acceptance criteria. | US-N03, US-N08–09 and section 8. |

Open decisions do not grant permission to implement the affected behaviour. In particular, no live bank integration can proceed until the payment feasibility, authorisation and safety requirements are resolved and approved.

## 10. V1 release acceptance (proposed)

V1 is ready for release only when:

1. The product owner has approved the baseline and sufficiently detailed domain specifications.
2. Approved core recording, pricing, favourites, recurrence, dashboard, pots and encouragement journeys are implemented and tested on target platforms.
3. Approved Plus subscription and aggregated intra-bank transfer journeys meet the confirmed V1 scope, with proven provider support and no custody of customer funds.
4. Money states and reporting are accurate; duplicate, failure, uncertain, correction and permission scenarios are covered by tests.
5. Accessibility, privacy, security, payment/provider and release checks pass their agreed gates.
6. Required brand artwork and user-facing copy are approved.
7. The project status tracker and implementation evidence accurately reflect what is complete, blocked or deferred.

## 11. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Consolidated confirmed product inputs and existing documents into a draft V1 requirements baseline, with proposed acceptance details, payment feasibility gate and outstanding decisions. |
