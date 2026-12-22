# Unspent Product Requirements

**Version:** 0.59  
**Date:** 22 December 2026  
**Owner:** Product owner  
**Status:** Approved V1 baseline. V1 excludes Plus and intra-bank transfers; those are V2. Confirmed product inputs remain distinguished from proposed requirements and open decisions. Remaining TBC items stay open until the related feature build begins. Feature implementation still requires an approved domain specification for that capability. `US-D11` authentication, recovery, deletion, privacy and operational decisions were recorded on 22 December 2026. `US-D01` was updated on 22 December 2026: a UK bank account holder is not required for V1, and age is checked by self-declaration. On 22 December 2026 the owner approved Open Food Facts and Open Prices as V1 data sources and accepted their published reuse terms, including attribution. `US-F14` custom items were confirmed on 22 December 2026. The catalogue uses the approved questionnaire categories as its first grouping. When several usable UK prices exist, the default is the most recent UK price. If an item has only non-UK prices, Unspent asks the user to enter a price. If the most recent UK price is more than 12 months old, Unspent still uses it as the default. If Open Food Facts and Open Prices do not cover a catalogue item, Unspent asks the user to enter a price. A user-adjusted price is stored in a Supabase table against the user's profile, becomes that user's standing price for the item, and overrides Open Prices data. Unspent never updates Open Prices data. V1 reads Open Prices using public access, with no Open Prices credentials in the mobile or web apps. UK source coverage is verified during catalogue implementation. The section 5.2 catalogue acceptance criteria were confirmed on 22 December 2026, with the stale-price line aligned to the recorded 12-month default rule. The catalogue section 6 implementation details were accepted on 22 December 2026. The catalogue and pricing domain specification was approved on 22 December 2026. Catalogue coding was authorised on 22 December 2026. On 22 December 2026 the owner decided that supermarket grocery products are unsuitable for Coffee or drinks on the go, Lunch on the go, and Takeaways or meals out. Those categories show the category itself and ask the user to enter a price. On 22 December 2026 the owner added live catalogue search as a later task: when a user starts typing an item name, Unspent will display matching items. On 22 December 2026 the owner approved the catalogue search domain specification, recorded the match rules, and authorised search coding. Catalogue search is implemented against the Unspent catalogue. Alias matching waits until alias values are supplied. On 22 December 2026 the owner confirmed the recording amount rules: for an avoided purchase, unspent = expected spend minus actual spend, where actual spend is zero; for a lower-cost alternative, unspent = expected spend minus actual spend, where the difference is positive. On 22 December 2026 the owner decided that if actual spend equals or exceeds expected spend, Unspent does not record an event, tells the user the amount is not a saving, and asks them to change the amounts. On 22 December 2026 the owner decided that if a user records the same item again, Unspent asks them to confirm; if they confirm, the repeat event is allowed. On 22 December 2026 the owner decided that a retry of the same submission keeps the first confirmed recording and does not create a second event. On 22 December 2026 the owner confirmed `US-F21`: maintain a history of the user's confirmed recorded events. On 22 December 2026 the owner confirmed `US-F22`: permit correction of records. Users have full CRUD capabilities for recorded events. For existing events, a user can update or delete an event only where an account transfer including that item has not taken place. On 22 December 2026 the owner decided that a user can record an unspent event for a date earlier than today. There is no limit on how far back the user may go. On 22 December 2026 the owner deferred partial saving until the questionnaire and real-time questions are specified. Until then, recording does not offer a partial-saving flow based on questionnaire answers or real-time questions. On 22 December 2026 the owner decided that a user cannot record an unspent event for a date later than today. A user can record today or an earlier date only. On 22 December 2026 the owner confirmed that recorded unspent amounts are stored as integer pence. On 22 December 2026 the owner decided that a recorded event does not need the proposed date/time, currency, original calculation inputs and price-provenance bundle. A recorded event keeps the confirmed price and the event date. History can show those. Currency and amount input are validated. Recurring-event exclusion and dashboard/allocation recalculation are deferred until those later domains are specified. The recording domain specification was approved on 22 December 2026. The recording section 6 implementation details were accepted on 22 December 2026. Recording coding was authorised on 22 December 2026. Recording is implemented. On 22 December 2026 the catalogue direction changed: Unspent owns and maintains a curated catalogue of common spending opportunities and default prices, including street prices and supermarket or other lower-cost alternative prices where applicable. Open Food Facts provides optional product enrichment and imagery. Open Prices may inform price research and is not the catalogue authority. Neither an Open Food Facts record nor a recent Open Prices observation is required for an item to appear. The detailed workflows in [unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md](unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md) remain proposed. That change does not authorise implementation. The previously implemented source-led catalogue remains in the codebase until a migration is authorised. On 22 December 2026 the owner approved the pricing catalogue specification with the recorded review decisions. The initial catalogue is the 185-entry workbook. The street price is the default expected price. A user-adjusted price remains that user's standing price. Missing street prices ask the user to enter a price. Estimates are shown and labelled. Supermarket or alternative comparisons are shown. Prices are UK-wide GBP regular prices. The published catalogue is stored in Supabase. Existing source-led favourites and standing prices are cleared at migration. Open Prices is not fetched in the user journey. The first implementation uses category icons. Catalogue maintenance uses controlled imports. A recorded event keeps the richer snapshot. The multipack rule is adopted. Catalogue coding was authorised on 22 December 2026. The Unspent-owned catalogue is implemented. On 22 December 2026 the owner kept partial saving deferred for V1. Recording continues without that flow. After questionnaire confirmation, starting favourites may be created when the questionnaire is implemented. Starting pots and recurring opportunities may be created only after those domains are implemented. Q4 spending-context answers are stored only and are not used to personalise V1 screens. V1 recurring opportunities use daily, weekly and monthly frequencies. If a recurring prompt is missed, dismissed or declined, Unspent does not record a saving. The user can still record that item later as a normal event. Dashboard periods use the user's device local timezone. Week start remains Monday. When a recorded event is created, updated or deleted, dashboard totals are recalculated from the user's remaining confirmed events. The user chooses the due day and time for a recurring opportunity, using the device local timezone. V1 always shows an in-app recurrence prompt and offers optional device notifications only after the user grants OS permission. The user manually allocates some or all of a recorded amount to one or more pots. Unallocated amounts remain identifiable. Allocations of an event must not exceed that event's amount. A pot has a user-chosen name, with optional target amount and optional target date. Repeated confirmation of the same recurring occurrence keeps the first confirmed recording. If a recurring occurrence is already confirmed and the user later records the same item separately, Unspent asks the user to confirm; if they confirm, the separate recording is allowed. V1 includes pause, change, discontinue and reminder-preference management. If a recorded event is deleted, its allocations are removed. If the amount is reduced below the allocated total, allocations are reduced so they do not exceed the new amount. If the amount increases, existing allocations stay unchanged. Allocations above a pot target are allowed. The user can edit and archive a pot. An archived pot keeps its history and cannot receive new allocations. The dashboard shows the current day, week, month and lifetime only. V1 encouragement includes positive reinforcement after a recording, plus a small set of illustrative unspending examples. V1 does not include challenges or personalised insights. Allocations are stored as integer pence. If a reduced event amount is allocated to more than one pot, Unspent asks the user which allocations to reduce. The user can move an allocation to another pot, provided the event's allocations still do not exceed the event amount. V1 shows recorded totals and allocated totals separately. On 22 December 2026 the owner approved the questionnaire, recurrence, dashboard, pots and encouragement domain specifications and accepted their section 6 implementation details. On 22 December 2026 the owner authorised coding for those remaining V1 domains.

## 1. Purpose and document authority

This document defines the approved functional and non-functional scope for Unspent V1. It also records Unspent Plus and intra-bank transfers as V2 scope. It translates the product concept into testable requirements without prescribing implementation details.

Read alongside:

- [unspent_PRODUCT_DESCRIPTION.md](unspent_PRODUCT_DESCRIPTION.md): product mission, positioning and value proposition.
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md): agreed brand identity, design constraints and proposed personality/tone.
- [unspent_PROJECT_STATUS_TRACKER.md](unspent_PROJECT_STATUS_TRACKER.md): current project state, permitted work and delivery progress.
- [unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md](unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md): approved Unspent-owned catalogue specification. Catalogue coding was authorised on 22 December 2026. The Unspent-owned catalogue is implemented.
- The root `.cursorrules`, `AGENTS.md` and applicable RSD foundational documents.

The requirements define product scope; the tracker defines current work authorisation. The RSD engineering, security, accessibility and quality baseline remains binding. A proposal, example, technical assumption or unapproved decision below must not be treated as an approved requirement.

### Status convention

- **Confirmed input (C):** explicitly stated by the product owner or recorded in the existing product description.
- **Proposed detail (P):** suggested functional interpretation or acceptance detail, requiring review.
- **Open decision (O):** unresolved; clarify before implementing the affected capability.

The product owner approved this V1 baseline on 22 December 2026. Proposed details remain proposed until confirmed in the relevant domain specification. Open TBC decisions stay unresolved until the related feature build begins.

## 2. Product overview

**Product:** Unspent  
**Tagline:** Didn't spend it? See it, Save it.

Unspent is a mobile application for iOS and Android that makes money people consciously choose not to spend visible and helps turn those everyday choices into meaningful savings.

Unlike conventional budgeting products, which predominantly focus on completed expenditure, Unspent focuses on avoided purchases and lower-cost alternatives. It makes the cumulative value of these decisions tangible and supports personally meaningful goals. Optional bank-to-bank movement of the resulting amounts is a V2 capability.

**Unspent never holds customer funds.** The intended V2 paid-tier transfer model moves money between existing accounts owned by the user.

### 2.1 Product promise

| Step | User benefit |
|---|---|
| Didn't spend it | Recognise an everyday spending decision that was made differently. |
| See it | Record and visualise the amount not spent. |
| Save it | Allocate that amount to a personal goal. V2 may also transfer money between existing accounts where Plus is enabled. |

An amount recorded as unspent is not necessarily money saved in a bank account. This distinction must be maintained throughout the product.

### 2.2 Objectives

- Make recording an unspent amount quick, intuitive and rewarding.
- Show the cumulative effect of small everyday spending choices.
- Help users build recurring intentional-spending habits.
- Connect unspent amounts to goals chosen by the user.
- Keep V1 focused on recording, goals and encouragement. Provide aggregated intra-bank transfers in V2 through Unspent Plus.
- Preserve user control, transparency and trust, with no custody of funds.

### 2.3 Intended audience and launch assumptions

The primary audience is people who wish to make intentional everyday spending decisions and build towards savings goals without having to maintain a detailed expenditure budget.

Confirmed launch assumptions: United Kingdom, GBP, age 18+, and anyone interested in improving their financial management. Age is checked by self-declaration. A UK bank account holder is not required for V1. Distribution strategy remains open.

## 3. Scope

### 3.1 Confirmed V1 product inputs

| ID | Capability | Status |
|---|---|---|
| US-C01 | Native/mobile application experience for iOS and Android. | C |
| US-C02 | Record an avoided everyday purchase or a lower-cost alternative. Provide intuitive visual item selection, including examples such as coffee, chocolate, drinks and travel. | C |
| US-C03 | Unspent owns and maintains a curated catalogue of common spending opportunities and default prices, including street prices and supermarket or other lower-cost alternative prices where applicable. Open Food Facts provides optional product enrichment and imagery; Open Prices may inform price research. Users can adjust defaults for their own circumstances. | C |
| US-C04 | Identify and access favourite items. | C |
| US-C05 | Configure recurring savings opportunities and prompt users to confirm that the saving was made. | C |
| US-C06 | Real-time dashboard showing daily, weekly, monthly and lifetime unspent amounts. | C |
| US-C07 | Personal savings pots/goals and allocations of unspent amounts to them. | C |
| US-C08 | Encouragement, examples of unspending, personalised insights, achievable challenges and positive reinforcement. | C (product direction; specific mechanics open) |
| US-C11 | Unspent never holds customer funds. | C |

### 3.1.1 Confirmed V2 product inputs

| ID | Capability | Status |
|---|---|---|
| US-C09 | Paid Unspent Plus tier at £1.99 per month, connecting existing user-owned bank accounts and enabling transfers. This is a V2 capability. | C |
| US-C10 | Intra-bank transfers are a V2 requirement. Accumulated amounts may be summarised/aggregated rather than initiating an individual transfer per recorded event. | C |

### 3.2 Tier model

V1 has no paid tier. All V1 launch features are available without Plus. Unspent Plus and intra-bank transfers are V2.

| Capability | V1 | V2 Unspent Plus (£1.99/month) |
|---|---|---|
| Record unspent events and adjust amounts | Included | Included |
| Visual catalogue and favourites | Included | Included |
| Recurring opportunities and confirmations | Included | Included |
| Dashboard and personal goals/pots | Included | Included |
| Encouragement, examples and insights/challenges | Included; limits TBD | Included |
| Connect existing bank accounts for transfers | Not included | Included, subject to supported banks/eligibility |
| Aggregate and transfer eligible unspent amounts between existing accounts at the same bank | Not included | Included, subject to authorisation and technical availability |

**Confirmed:** V1 has no money movement. V2 paid-tier price, bank connectivity and intra-bank transfers.  
**Proposed:** detailed V2 subscription lifecycle. No free trial, annual plan, minimum transfer, cadence, bank coverage or provider is assumed.

### 3.3 Initial boundaries

- V1 does not include Plus, bank-account connection or intra-bank transfers. Those are V2.
- Cross-bank transfers, custody, Unspent-operated bank accounts or wallets, lending, investments, automated financial advice, transaction-analysis budgeting and bill switching are not approved V1 or V2 features.
- A savings pot represents a tracked goal/allocation within Unspent unless an explicitly approved integration maps it to a real bank account or bank feature. Creating a pot does not create a bank account.
- Web is secondary under the RSD foundation. A consumer web app and additional distribution channels require separate scope decisions. On 22 December 2026 the owner approved the admin portal scope: a separate web admin portal for user management, high-level counts, catalogue maintenance, questionnaire-definition maintenance and audit.
- Unspent should not encourage skipping essential purchases or shame users for spending.

## 4. Core journeys

### 4.1 Record an everyday choice

1. The user identifies an item or activity they did not purchase, or a lower-cost alternative.
2. They choose an appropriate visual catalogue entry or their own item (manual entry proposed).
3. Unspent presents the street price as the default expected price and any applicable supermarket or lower-cost alternatives, using a personal standing price where one exists. Comparable quantities, the full pack or period cost, the equivalent unit price and the illustrative saving are shown. The user confirms or edits the expected and actual amounts.
4. The user records the event.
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
4. The user can distinguish goal allocations from any later confirmed transfers.

### 4.4 Convert recorded amounts into actual bank transfers (Plus, V2)

1. The user subscribes to Plus and connects eligible existing accounts with the supported bank/partner.
2. The user selects the source and destination account they own.
3. The user reviews the applicable transfer rules, permissions and aggregate amount.
4. Eligible amounts are grouped according to agreed transfer settings.
5. A supported, authorised payment mechanism requests the transfer at the appropriate time.
6. Unspent updates the transfer state using the applicable provider/bank result and clearly distinguishes pending, failed and confirmed status.

Aggregation and authorised automation are the intent. Exact frequency, consent model, payment method, bank coverage, eligibility, confirmation steps and failure handling must be validated before implementation.

## 5. Functional requirements and acceptance criteria

Each requirement below has a stable ID. Product-owner inputs are captured in the capability column. The V1 baseline is approved. Detailed acceptance criteria and proposed behaviours still require confirmation in the relevant domain specification before implementation.

### 5.1 Account and settings

| ID | Requirement | Status |
|---|---|---|
| US-F01 | Support a private user workspace for personal records, preferences, goals and recurring opportunities. | P |
| US-F02 | Enable access to account settings, notification preferences and data controls. Plus and bank connectivity settings apply in V2. | P |

Proposed acceptance criteria:

- Records and settings are associated with the authenticated user and cannot be accessed by another user.
- V1 tracking does not require a bank account connection for product features. A UK bank account holder is not required for V1, as confirmed in US-D01. Age eligibility is checked by self-declaration.
- The user can understand and control enabled notification functionality. Banking controls apply in V2.
- Authentication methods, account creation, recovery and deletion flows follow the confirmed `US-D11` decisions in section 9.

### 5.2 Item catalogue and prices

| ID | Requirement | Status |
|---|---|---|
| US-F10 | Present a visual, Unspent-owned catalogue of everyday items and activities, using the nine existing spending categories, suitable for recording unspent amounts. Catalogue membership does not depend on external coverage. | C |
| US-F11 | Maintain Unspent-owned street prices and, where applicable, supermarket or other lower-cost alternative prices. Use Open Food Facts for optional product enrichment and imagery, and Open Prices only as optional price-research evidence. | C |
| US-F12 | Allow the user to adjust a default price to reflect actual/local pricing. A user can confirm or adjust expected spend and actual spend before recording. | C |
| US-F13 | Allow saving, finding and removing favourite items. Favourites use stable Unspent item identities. | C |
| US-F14 | Support a manual/custom item or value where an appropriate catalogue entry or comparison is unavailable. Recording remains possible when an external image or price observation is missing. | C |
| US-F15 | Provide catalogue search. When a user starts typing an item name, Unspent displays matching items from the Unspent catalogue, including names, aliases and category metadata. Search must not use a live Open Food Facts query as the primary catalogue search. | C |

Confirmed acceptance criteria:

- The user can identify an item using recognisable imagery plus accessible text labels.
- Suggested prices identify their nature as a default/estimate rather than a guaranteed local price.
- A user may edit a price before recording; an updated catalogue price does not retrospectively change confirmed historical values.
- If a price is missing or unsuitable, the user can enter a price without being blocked.
- Favourites are available through a quick-access workflow.
- The implemented source-led catalogue used Open Food Facts and Open Prices. Under that implementation, a UK price more than 12 months old was still used as the default, and UK source coverage was verified during catalogue implementation. Those source-led default rules are not the target catalogue.
- Live catalogue search (`US-F15`) searches the Unspent catalogue. It does not use a live Open Food Facts query as the primary catalogue search. Search uses substring matching, ignores case, spaces and punctuation, and starts after 3 characters. Search uses item names, category label, subcategory and category key, and includes the user's custom items. Results are alphabetical. Alias matching waits until alias values are supplied.
- The previously implemented source-led catalogue, including the most-recent-UK-price default and the grocery fallback for Coffee or drinks on the go, Lunch on the go, and Takeaways or meals out, is no longer the runtime catalogue. The published Unspent catalogue is the runtime source of truth.
- A user-adjusted price stored against the user's profile remains that user's standing price.
- The initial Unspent catalogue is the 185-entry UK/GBP workbook. The published catalogue is stored in Supabase and is the runtime source of truth.
- The street price is the default expected price. Where a supermarket or alternative price exists, show the pack or period cost, the equivalent unit price and the illustrative saving.
- If a catalogue item has no usable street price, show the item and ask the user to enter a price.
- Unverified starter estimates may be shown as default prices when labelled as estimates.
- Use one UK-wide GBP price set and regular prices only.
- The first implementation uses category icons. Open Food Facts matching is later work.
- Do not fetch Open Prices in the user journey.
- At migration, clear existing source-led favourites and standing prices and start the Unspent catalogue fresh.
- A common item such as a standard KitKat 4 Finger bar can appear even when it has no recent Open Prices observation and no Open Food Facts image.
- Acceptance criteria `US-PC-01` to `US-PC-16` apply, subject to the recorded review decisions.

### 5.3 Unspent events and amounts

| ID | Requirement | Status |
|---|---|---|
| US-F20 | Record a consciously avoided purchase or lower-cost alternative and the unspent amount. | C |
| US-F21 | Maintain a history of the user's confirmed recorded events. | C |
| US-F22 | Permit correction of records subject to agreed financial history and reconciliation rules. | C |

Confirmed amount rules:

- Avoided purchase: unspent = expected spend minus actual spend, where actual spend is zero.
- Lower-cost alternative: unspent = expected spend minus actual spend, where the difference is positive.
- If actual spend equals or exceeds expected spend, Unspent does not record an event, tells the user the amount is not a saving, and asks them to change the amounts.
- If a user records the same item again, Unspent asks them to confirm. If they confirm, the repeat event is allowed. A user may have made the same choice twice in succession.
- A retry of the same submission keeps the first confirmed recording and does not create a second event.
- Users have full CRUD capabilities for recorded events. For existing events, a user can update or delete an event only where an account transfer including that item has not taken place.
- A user can record an unspent event for a date earlier than today. There is no limit on how far back the user may go.
- A user cannot record an unspent event for a date later than today. A user can record today or an earlier date only.
- Recorded unspent amounts are stored as integer pence. Recording must not use floating-point rounding for stored amounts.
- A recorded event keeps the richer snapshot: comparison inputs, item identity, quantity, currency, calculation method, provenance, confirmed amount and event date. History can show those.
- Currency and amount input are validated.
- Partial saving based on questionnaire answers or real-time questions is deferred until those later domains are specified. Until then, recording does not offer that partial-saving flow.
- Recurring-event exclusion is deferred until the recurrence domain is specified.
- Correction recalculation of dashboard and allocation totals is deferred until those later domains are specified.

Proposed amount rules:

- Do not create a positive saving when actual spend equals or exceeds expected spend.
- A multipack's hypothetical saving is not recorded unless the user confirms a comparable quantity. The same benefit is not counted both when buying a pack and when using its contents.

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
| US-F42 | Show distinct totals or status views for recorded and allocated amounts in V1. Eligible-to-transfer and confirmed transferred amounts apply in V2. | P (required for transparent experience) |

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
- A recorded allocation is not a claim that money is present in a corresponding bank account. Mapping of multiple virtual goals to actual bank accounts is a V2 question and remains TBD.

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

### 5.8 Plus subscription and entitlement (V2)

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

### 5.9 Open Banking: account connection and intra-bank transfers (V2)

| ID | Requirement | Status |
|---|---|---|
| US-F80 | Allow eligible Plus users to connect existing accounts they own, to support transfers from one account (e.g. current) to another (e.g. savings). | C |
| US-F81 | Support intra-bank transfers in V2. | C |
| US-F82 | Aggregate eligible recorded unspent amounts for transfer rather than requiring a separate event-level bank transaction. | C |
| US-F83 | Initiate transfers using a supported, authorised payment mechanism; Unspent never holds customer funds. | C (provider/flow P) |
| US-F84 | Display and reconcile actual transfer outcomes and ensure an amount is not inadvertently transferred more than once. | P |
| US-F85 | Allow the user to manage bank connection/consent and authorisation settings, pause automation, and understand pending activity. | P |

Proposed acceptance criteria and hard safeguards for review:

- Only supported, eligible, user-owned source and destination accounts may be selected, at the same bank for approved V2 scope.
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

**V2 feasibility gate:** evaluate supported intra-bank payment models, authorisation/consent requirements, own-account support, availability and coverage, transaction costs, sustainable economics, provider contracts, relevant regulatory responsibilities and security/privacy controls. Verify all of these with current authoritative documentation, provider sandbox testing and appropriate professional review before any live payment implementation. If the proposed automated model is not feasible, report concrete alternatives and obtain a product-owner decision; do not quietly remove the V2 transfer capability or switch to a custodial model.

## 6. Financial information and terminology

These distinct records are necessary to make the product proposition accurate:

| Concept | Meaning |
|---|---|
| Street price | A reference price for the normal discretionary purchase in the relevant context. It is not a guaranteed local price or a nationwide average. |
| Supermarket price | The price for the same product, or a comparable equivalent, bought from a supermarket, including a qualifying multipack. |
| Alternative price | The cost of a clearly described lower-cost substitute, service, home-prepared equivalent, discounted option or plan. A supermarket price is one type of alternative price. |
| Comparison unit | A standard unit for comparing costs, such as one bar of a stated size, one serving, one journey or one month. |
| Pack or period price | The full purchase price of a pack or defined billing period. |
| Suggested saving | An illustrative difference between a default street price and a comparable alternative cost. It is not a recorded unspent amount until the user confirms it. |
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
| US-N02 | Brand | Follow the approved decisions in the brand guidelines (palette, tagline, concept and approved logo artwork). Proposed personality and application UI typography require explicit approval before being treated as final. |
| US-N03 | Accessibility | Target WCAG 2.1 AA per the RSD baseline; recognise images with text, use accessible controls, clear status feedback and validate actual contrast and interaction states. |
| US-N04 | Data integrity | Exact monetary representation, consistent aggregate calculations, isolation between users, reliable record de-duplication and explainable adjustments. Catalogue identity and approved default prices are independent of external refresh. Transfer de-duplication applies in V2. |
| US-N05 | Security | Follow RSD authentication, data-access abstraction, least privilege, RLS, secret handling, secure provider integrations and environment separation. Verify payment/connection-specific security design before live V2 use. |
| US-N06 | Privacy | Minimise data collection, make purposes/permissions clear and define user data access/deletion/retention, logging and provider data handling before production use. |
| US-N07 | Reliability | Clear actionable failures; no silent loss. Catalogue browsing, search and recording must not depend on a live external catalogue request. In V2, no false payment success. Define synchronisation, retry, uncertain payment state and recovery policies for V2 transfers. |
| US-N08 | Performance | Responsive item discovery, recording and dashboard feedback from the published Unspent catalogue; quantitative latency/availability targets to be agreed with measured baselines. External enrichment must not block discovery. |
| US-N09 | Testability | Deterministic tests for amount calculations, catalogue comparisons, ingestion and identity migration; tests for periods, recurrence and allocation; V2 tests for entitlements and transfer-state handling; provider sandbox/negative-case tests for V2; accessibility checks; CI quality gates. |
| US-N10 | Governance | No new architectural stack, real payment implementation or unapproved scope without authorised design and verification. Maintain the no-custody constraint. |

These are proposed acceptance-oriented requirements except where the underlying RSD or confirmed product constraints already apply. Do not assume regulatory approval, payment-provider capability, public-data licensing or bank coverage. Verify those dependencies in dedicated discovery work.

## 8. Proposed success measures

The following are suggested product metrics, not committed targets:

- Activation: users recording their first unspent event.
- Recording engagement: proportion of active users recording confirmed events; time to record.
- Habit engagement: recurring opportunities configured and completed/confirmed.
- Goal engagement: users with an active pot and allocated progress.
- Retention: returning users over agreed time windows.
- V2: Plus adoption and bank connection completion.
- V2: Transfer funnel: eligible amounts, authorisation, confirmed execution, failed/uncertain outcomes and reconciliation accuracy.
- User trust: clarity of recorded versus allocated amounts, and in V2 versus transferred amounts, support/complaint reasons.

Never misrepresent recorded unspent amounts as money in a bank account. Define metrics, denominators, events, privacy constraints and targets prior to production instrumentation.

## 9. Decisions and dependencies

| ID | Decision required | Why / affected requirements |
|---|---|---|
| US-D01 | Confirm launch geography, currency, age eligibility and target audience. | Local pricing, banking eligibility, privacy/UX, all amount handling. | Confirmed: UK, GBP, 18+, and anyone interested in improving their financial management. Age is checked by self-declaration. A UK bank account holder is not required for V1. |
| US-D02 | Confirm V1 and V2 tier entitlements, subscription lifecycle, billing channel, limits and commercial economics. | US-F70–72; paid-transfer viability. | Confirmed: V1 has all launch features and no money movement. Plus and intra-bank transfers are V2. V2 Plus is a monthly £1.99 subscription via the app store, with no usage limits. Viability remains TBC. |
| US-D03 | Confirm catalogue ownership, categories, visual content strategy, default-price derivation, street and supermarket or alternative prices, optional enrichment, and manual item fallback. | US-F10–15. | On 22 December 2026 the catalogue direction changed. Unspent owns and maintains the core catalogue of common items and activities. The catalogue uses the nine existing spending categories. Where applicable, it records both street prices and supermarket or other lower-cost alternative prices. Open Food Facts enriches catalogue entries, particularly with recognisable product images. Open Prices may inform price research. Neither an Open Food Facts record nor a recent Open Prices observation is required for an item to appear. Unspent never writes Open Prices data. The initial UK/GBP seed is `unspent_UK_Price_Catalogue_v0.1.xlsx`, with 185 entries. The spreadsheet is an authoring input, not a runtime source. The previously implemented source-led catalogue is no longer the runtime catalogue. On 22 December 2026 the owner approved the pricing catalogue specification with the recorded review decisions: 185-entry workbook; street price as the default; standing prices retained; missing street prices ask the user to enter a price; labelled estimates; supermarket or alternative comparisons; UK-wide GBP regular prices; published catalogue in Supabase; existing source-led favourites and standing prices cleared at migration; no Open Prices fetch in the user journey; category icons first; controlled imports. Catalogue coding was authorised on 22 December 2026. The Unspent-owned catalogue is implemented. |
| US-D04 | Confirm event date/backdating, editing/deletion, partial-saving and duplicate/adjustment rules. | US-F20–22, dashboard, pots and transfers. | Allow users full access to events, users can select partial saving amount based on data they have input either via the questionnaire or via real-time questions. On 22 December 2026 the owner decided that if actual spend equals or exceeds expected spend, Unspent does not record an event, tells the user the amount is not a saving, and asks them to change the amounts. On 22 December 2026 the owner decided that if a user records the same item again, Unspent asks them to confirm; if they confirm, the repeat event is allowed. On 22 December 2026 the owner decided that a retry of the same submission keeps the first confirmed recording and does not create a second event. On 22 December 2026 the owner decided that users have full CRUD capabilities for recorded events. For existing events, a user can update or delete an event only where an account transfer including that item has not taken place. On 22 December 2026 the owner decided that a user can record an unspent event for a date earlier than today. There is no limit on how far back the user may go. On 22 December 2026 the owner deferred partial saving until the questionnaire and real-time questions are specified. Until then, recording does not offer a partial-saving flow based on questionnaire answers or real-time questions. On 22 December 2026 the owner decided that a user cannot record an unspent event for a date later than today. A user can record today or an earlier date only. On 22 December 2026 the owner confirmed that recorded unspent amounts are stored as integer pence. On 22 December 2026 the owner decided that a recorded event does not need the proposed date/time, currency, original calculation inputs and price-provenance bundle. A recorded event keeps the confirmed price and the event date. History can show those. Currency and amount input are validated. Recurring-event exclusion and dashboard/allocation recalculation are deferred until those later domains are specified. The recording domain specification was approved on 22 December 2026. The recording section 6 implementation details were accepted on 22 December 2026. Recording coding was authorised on 22 December 2026. Recording is implemented. On 22 December 2026 the owner adopted the richer recording snapshot: comparison inputs, item identity, quantity, currency, calculation method, provenance, confirmed amount and event date. The multipack rule was also adopted. |
| US-D05 | Confirm recurrence frequencies, scheduling, notification preferences and missed/declined occurrence behaviour. | US-F30–32. | On 22 December 2026 the owner decided that V1 recurring opportunities use daily, weekly and monthly frequencies. If a recurring prompt is missed, dismissed or declined, Unspent does not record a saving. The user can still record that item later as a normal event. The user chooses the due day and time when creating the opportunity, using the device local timezone. V1 always shows an in-app prompt and offers optional device notifications only after the user grants OS permission. Recurring-event exclusion and remaining preference behaviour remain unanswered. |
| US-D06 | Confirm reporting period boundaries, timezone and dashboard/insight scope. | US-F40–42. | Various reporting periods (daily, weekly, monthly, alltime), Week start = Monday. On 22 December 2026 the owner decided that dashboard periods use the user's device local timezone. When a recorded event is created, updated or deleted, dashboard totals are recalculated from the user's remaining confirmed events. Remaining period and insight items remain TBC. |
| US-D07 | Confirm pot structure, targets, automatic/manual allocation rules, precision and account mapping. | US-F50–52, US-F82. | You can decide sensible logic for these. On 22 December 2026 the owner decided that the owner will decide the pot and allocation rules. Cursor must not invent them. The user manually allocates some or all of a recorded amount to one or more pots. Unallocated amounts remain identifiable. Allocations of an event must not exceed that event's amount. Remaining pot structure, target, precision, reallocation and removal rules remain unconfirmed. |
| US-D08 | Confirm V1 encouragement, challenge and personalisation features. Approve brand personality, copy and final artwork as required. | US-F60–61, US-N02. | TBC
| US-D09 | Evaluate provider and intra-bank transfer feasibility, supported-account policy, authorisation/consent and permitted automation. | V2 dependency, US-F80–85. | TBC
| US-D10 | Confirm aggregation cadence, minimum/maximum amounts (if any), eligible amount policy, user controls, retry/failure/reconciliation and pending-state handling. | V2 dependency, US-F82–85. | Will offer weekly or monthly aggregations, minimum amount for transfer is TBC, but assume £10 (will inform user if unspent amount falls below this when transfer date is due) |
| US-D11 | Confirm authentication/account lifecycle, privacy/security requirements, production operational controls, and required legal or regulatory review. | US-F01–02, US-F70–85, US-N05–10. | Confirmed 22 December 2026: usual Supabase email-and-password authentication with email verification. Recovery is in-app password reset only; if the account email cannot be reached, the account is unrecoverable. A user may delete their account from settings after confirming and typing `confirm`; deletion is immediate and no data is retained. Users see their data through the normal product UI only; there is no extra data-viewing screen and no download or export. Data requests go through the privacy policy. The existing privacy policy will be updated to align with Unspent and must be in place before production launch. A user must accept the privacy notice or terms before creating an account. V1 processors are Supabase and Resend. Open Food Facts and Open Prices are approved V1 data sources. Unused account data is kept for 6 months after last use; logs are kept for 6 months; nothing is retained after deletion. No legal or regulatory review is required before V1 launch, and no extra UK constraints were stated. An admin user supports locked-out accounts and can disable an account, but cannot restore access if the account email is lost. No extra production controls beyond the RSD baseline. On 22 December 2026 the owner approved the admin portal scope and the admin portal domain specification, and authorised admin portal coding. |
| US-D12 | Agree quantitative success measures, accessibility verification, performance expectations and launch acceptance criteria. | US-N03, US-N08–09 and section 8. | TBC

Open decisions do not grant permission to implement the affected behaviour. Remaining TBC items stay open until the related feature build begins, and must be resolved in that feature's domain specification before implementation. No live bank integration can proceed until the payment feasibility, authorisation and safety requirements are resolved and approved.

## 10. V1 release acceptance

V1 is ready for release only when:

1. The product owner has approved the baseline and sufficiently detailed domain specifications.
2. Approved core recording, pricing, favourites, recurrence, dashboard, pots and encouragement journeys are implemented and tested on target platforms. The approved Unspent-owned catalogue migration, price-comparison validation, independent item discovery and compliant imagery or evidence use are included before release.
3. V1 does not require Plus or intra-bank transfers. Those journeys are V2 and must not be treated as V1 release criteria.
4. Recorded and allocated money states and reporting are accurate; duplicate, failure, correction and permission scenarios are covered by tests. Transfer-state scenarios apply in V2.
5. Accessibility, privacy, security and release checks pass their agreed gates. Payment/provider checks apply to V2.
6. Required brand artwork and user-facing copy are approved.
7. The project status tracker and implementation evidence accurately reflect what is complete, blocked or deferred.

## 11. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Consolidated confirmed product inputs and existing documents into a draft V1 requirements baseline, with proposed acceptance details, payment feasibility gate and outstanding decisions. |
| 0.2 | 22 December 2026 | Recorded US-D01: UK, GBP, 18+, anyone interested in improving their financial management, and the user must be a UK bank account holder. |
| 0.3 | 22 December 2026 | Reclassified Unspent Plus and intra-bank transfers as V2. V1 records, allocates and encourages; it does not move money. |
| 0.4 | 22 December 2026 | Moved Plus and intra-bank transfer inputs out of the V1 confirmed list. V1 release criteria no longer require payment or transfer journeys. |
| 0.5 | 22 December 2026 | Product owner approved the V1 baseline. Remaining TBC items stay open until the related feature build begins. First domain specification authorised. Supabase and Netlify will be provisioned later. |
| 0.6 | 22 December 2026 | Recorded owner `US-D11` decisions for authentication, recovery, deletion, privacy, retention, processors, legal review and production operational controls. |
| 0.7 | 22 December 2026 | Updated `US-D01`: a UK bank account holder is not required for V1. Age is checked by self-declaration. |
| 0.8 | 22 December 2026 | Recorded owner approval of Open Food Facts and Open Prices as V1 data sources. Licensing, attribution and coverage still need confirmation before production use. |
| 0.9 | 22 December 2026 | Recorded owner acceptance of the published Open Food Facts and Open Prices reuse terms, including attribution. Coverage and default-price derivation remain open. |
| 0.10 | 22 December 2026 | Confirmed `US-F14`: users can add a custom item when no suitable catalogue entry is available. |
| 0.11 | 22 December 2026 | Confirmed that the catalogue uses the approved questionnaire categories as its first grouping. Coverage and default-price derivation remain open. |
| 0.12 | 22 December 2026 | Confirmed that when several usable UK prices exist, the default is the most recent UK price. Coverage and the rule for items with only non-UK prices remain open. |
| 0.13 | 22 December 2026 | Confirmed that if an item has only non-UK prices, Unspent asks the user to enter a price. Coverage and quality remain open. |
| 0.14 | 22 December 2026 | Confirmed that if the most recent UK price is more than 12 months old, Unspent still uses it as the default. Coverage and quality for UK and non-food categories remain open. |
| 0.15 | 22 December 2026 | Confirmed that if Open Food Facts and Open Prices do not cover a catalogue item, Unspent asks the user to enter a price. UK source coverage remains unverified. |
| 0.16 | 22 December 2026 | Confirmed that a user-adjusted price becomes that user's standing price for the item. UK source coverage remains unverified. |
| 0.17 | 22 December 2026 | Confirmed that a user-updated price is stored against the user's profile and overrides Open Prices data. Unspent never updates Open Prices data. |
| 0.18 | 22 December 2026 | Confirmed that user price overrides are stored in a Supabase table against the user's profile. |
| 0.19 | 22 December 2026 | Confirmed that V1 reads Open Prices using public access, with no Open Prices credentials in the mobile or web apps. |
| 0.20 | 22 December 2026 | Confirmed that UK source coverage is verified during catalogue implementation and does not block approval of the catalogue specification. |
| 0.21 | 22 December 2026 | Confirmed the section 5.2 catalogue acceptance criteria, with the stale-price line aligned to the recorded 12-month default rule. |
| 0.22 | 22 December 2026 | Accepted the catalogue section 6 implementation details. |
| 0.23 | 22 December 2026 | Recorded owner approval of the catalogue and pricing domain specification. Catalogue coding is not authorised. |
| 0.24 | 22 December 2026 | Recorded owner authorisation to begin catalogue coding, including creation of the user price-override table. |
| 0.25 | 22 December 2026 | Recorded that supermarket grocery products are unsuitable for Coffee or drinks on the go, Lunch on the go, and Takeaways or meals out. Those categories show the category itself and ask the user to enter a price. |
| 0.26 | 22 December 2026 | Added `US-F15` live catalogue search as a later task. When a user starts typing an item name, Unspent will display matching items. Implementation is deferred. |
| 0.27 | 22 December 2026 | Confirmed the recording amount rules: for an avoided purchase, unspent = expected spend minus actual spend, where actual spend is zero; for a lower-cost alternative, unspent = expected spend minus actual spend, where the difference is positive. |
| 0.28 | 22 December 2026 | Confirmed that if actual spend equals or exceeds expected spend, Unspent does not record an event, tells the user the amount is not a saving, and asks them to change the amounts. |
| 0.29 | 22 December 2026 | Confirmed that if a user records the same item again, Unspent asks them to confirm. If they confirm, the repeat event is allowed. |
| 0.30 | 22 December 2026 | Confirmed that a retry of the same submission keeps the first confirmed recording and does not create a second event. |
| 0.31 | 22 December 2026 | Confirmed `US-F21`: maintain a history of the user's confirmed recorded events. |
| 0.32 | 22 December 2026 | Confirmed `US-F22`: permit correction of records. The detailed correction rules remain open. |
| 0.33 | 22 December 2026 | Confirmed that users have full CRUD capabilities for recorded events. For existing events, a user can update an event only where an account transfer including that item has not taken place. |
| 0.34 | 22 December 2026 | Confirmed that a user cannot delete an event after an account transfer including that item has taken place. |
| 0.35 | 22 December 2026 | Confirmed that a user can record an unspent event for a date earlier than today. How far back a user may go remains open. |
| 0.36 | 22 December 2026 | Confirmed that there is no limit on how far back a user may record an unspent event. |
| 0.37 | 22 December 2026 | Deferred partial saving until the questionnaire and real-time questions are specified. Until then, recording does not offer a partial-saving flow based on questionnaire answers or real-time questions. |
| 0.38 | 22 December 2026 | Confirmed that a user cannot record an unspent event for a date later than today. A user can record today or an earlier date only. |
| 0.39 | 22 December 2026 | Confirmed that recorded unspent amounts are stored as integer pence. |
| 0.40 | 22 December 2026 | Recorded that a recorded event does not need the proposed date/time, currency, original calculation inputs and price-provenance bundle. A recorded event records the confirmed price at the time of entry. |
| 0.41 | 22 December 2026 | Confirmed that a recorded event keeps the confirmed price and the event date. History can show those. |
| 0.42 | 22 December 2026 | Confirmed currency and amount validation for recording. Deferred recurring-event exclusion and dashboard/allocation recalculation until those later domains are specified. |
| 0.43 | 22 December 2026 | Recorded owner approval of the recording domain specification. Recording coding is not authorised. |
| 0.44 | 22 December 2026 | Accepted the recording section 6 implementation details. Recording coding is not authorised. |
| 0.45 | 22 December 2026 | Recorded the Unspent-owned catalogue direction from the draft pricing catalogue specification. Open Food Facts is optional enrichment. Open Prices is optional price research, not the catalogue authority. Detailed workflows remain proposed. Catalogue migration is not authorised. |
| 0.46 | 22 December 2026 | Recorded owner approval of the pricing catalogue specification and the review decisions. Catalogue coding is not authorised. |
| 0.47 | 22 December 2026 | Recorded owner authorisation to begin catalogue coding and the implemented Unspent-owned catalogue. |
| 0.48 | 22 December 2026 | Recorded owner authorisation to begin recording coding and the implemented recording journeys. |
| 0.49 | 22 December 2026 | Recorded that partial saving stays deferred for V1; starting questionnaire favourites may be created when the questionnaire is implemented; starting pots and recurring opportunities wait until those domains are implemented; and the owner will decide the `US-D07` pot and allocation rules. Remaining V1 specification drafts are not approved. Coding for those domains is not authorised. |
| 0.50 | 22 December 2026 | Recorded that Q4 spending-context answers are stored only; V1 recurring opportunities use daily, weekly and monthly frequencies; a missed, dismissed or declined recurring prompt does not record a saving; and dashboard periods use the user's device local timezone. Remaining V1 specification drafts are not approved. Coding for those domains is not authorised. |
| 0.51 | 22 December 2026 | Recorded user-chosen recurrence due day and time in the device local timezone; in-app recurrence prompts with optional device notifications after OS permission; dashboard recalculation from remaining confirmed events; and manual allocation of some or all of a recorded amount to one or more pots. Remaining V1 specification drafts are not approved. Coding for those domains is not authorised. |
| 0.52 | 22 December 2026 | Recorded that repeated confirmation of the same recurring occurrence keeps the first recording; a later separate recording of the same item asks for confirmation; V1 includes recurrence pause, change, discontinue and reminder-preference management; and a pot has a user-chosen name with optional target amount and date. Remaining V1 specification drafts are not approved. Coding for those domains is not authorised. |
| 0.53 | 22 December 2026 | Recorded allocation handling after event update or delete, over-target allocations, pot edit and archive, current-period dashboard viewing, and V1 encouragement limited to reinforcement and illustrative examples. Remaining V1 specification drafts are not approved. Coding for those domains is not authorised. |
| 0.54 | 22 December 2026 | Recorded integer-pence allocations, asking the user which allocations to reduce, moving an allocation to another pot, and distinct recorded and allocated totals. Remaining V1 specification drafts are not approved. Coding for those domains is not authorised. |
| 0.55 | 22 December 2026 | Recorded owner approval of the questionnaire, recurrence, dashboard, pots and encouragement domain specifications and acceptance of their section 6 implementation details. Coding for those domains is not authorised. |
| 0.56 | 22 December 2026 | Recorded owner authorisation to begin coding for the remaining V1 domains. |
| 0.57 | 22 December 2026 | Recorded implemented `US-F15` catalogue search against the Unspent catalogue. Alias matching remains deferred until alias values are supplied. |
| 0.58 | 22 December 2026 | Recorded owner approval of the admin portal scope and admin portal domain specification. Admin portal coding is not authorised. |
| 0.59 | 22 December 2026 | Recorded owner authorisation to begin admin portal coding. |
