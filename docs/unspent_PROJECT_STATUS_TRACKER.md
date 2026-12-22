# Unspent Project Status Tracker

**Version:** 1.53  
**Date:** 22 December 2026  
**Status:** Live project tracker. V1 requirements baseline is approved. The questionnaire, pots, dashboard, recurrence and encouragement domains are implemented. On 22 December 2026 the owner removed the questionnaire Q2 habit-selection cap. Q1 goals stay capped at three. On 22 December 2026 the owner decided that questionnaire subscriptions are listed, not treated as a regular purchase. On 22 December 2026 the owner asked for admin portal documentation, including catalogue and questionnaire maintenance. The owner decided that questionnaire maintenance covers the definition only, that catalogue maintenance includes an item editor and controlled import, and that catalogue changes edit published items directly. On 22 December 2026 the owner approved the admin portal scope, accepted the section 6 implementation details, recorded the remaining review decisions, approved the admin portal domain specification, and authorised admin portal coding. Admin portal implementation is in place. Signed-in manual checks still need the administrator password. The authentication domain specification is approved. `US-D11` and eligibility decisions are recorded. Authentication coding is authorised. The source-led catalogue and pricing domain specification was approved and implemented. On 22 December 2026 the catalogue direction changed: Unspent owns and maintains a curated catalogue of common spending opportunities and default prices, including street prices and supermarket or other lower-cost alternative prices where applicable. Open Food Facts provides optional product enrichment and imagery. Open Prices may inform price research and is not the catalogue authority. The pricing catalogue specification is approved, with the recorded review decisions. Catalogue coding was authorised on 22 December 2026. The Unspent-owned catalogue is implemented: the 185-entry workbook is published in Supabase, browsing uses that catalogue, and Open Prices is not fetched in the user journey. On 22 December 2026 the owner approved the catalogue search domain specification, recorded the match rules and authorised search coding. Live catalogue search is implemented against the Unspent catalogue. Alias matching waits until alias values are supplied. The recording domain specification is approved. The recording section 6 implementation details are accepted. Recording coding was authorised on 22 December 2026. Recording is implemented. The recording amount rules, zero/negative difference handling, confirmed repeat-item recording, same-submission retry handling, event history and full CRUD correction are confirmed. Update and deletion are blocked after an account transfer that includes the item. A user can record an unspent event for a date earlier than today. There is no limit on how far back the user may go. Partial saving is deferred until the questionnaire and real-time questions are specified. A user cannot record an unspent event for a date later than today. Recorded unspent amounts are stored as integer pence. A recorded event keeps the richer snapshot: comparison inputs, item identity, quantity, currency, calculation method, provenance, confirmed amount and event date. The multipack rule is adopted. Currency and amount input are validated. Recurring-event exclusion and dashboard/allocation recalculation are deferred until those later domains are specified. On 22 December 2026 the owner approved the questionnaire, recurrence, dashboard, pots and encouragement domain specifications and accepted their section 6 implementation details. On 22 December 2026 the owner authorised coding for those remaining V1 domains, including migration scripts and test confirmations. On 22 December 2026 the owner kept partial saving deferred for V1. After questionnaire confirmation, starting favourites may be created when the questionnaire is implemented. Starting pots and recurring opportunities may be created only after those domains are implemented. The owner decided the `US-D07` pot and allocation rules during this review. Cursor did not invent them. Q4 spending-context answers are stored only. V1 recurring opportunities use daily, weekly and monthly frequencies. A missed, dismissed or declined recurring prompt does not record a saving. Dashboard periods use the user's device local timezone. The user chooses the due day and time for a recurring opportunity. V1 uses an in-app recurrence prompt with optional device notifications after OS permission. Dashboard totals are recalculated from remaining confirmed events after create, update or delete. The user manually allocates some or all of a recorded amount to one or more pots. A pot has a user-chosen name, with optional target amount and optional target date. Repeated confirmation of the same recurring occurrence keeps the first recording. A later separate recording of the same item asks for confirmation. V1 includes recurrence pause, change, discontinue and reminder-preference management. Allocation handling after event update or delete is recorded. Over-target allocations are allowed. Pots can be edited and archived. The dashboard shows the current day, week, month and lifetime only. V1 encouragement is limited to reinforcement after a recording and illustrative examples. Allocations are stored as integer pence. The user is asked which allocations to reduce when an event amount falls. Allocations can be moved between pots. V1 shows recorded and allocated totals separately. The development Supabase project is provisioned.

This is the authoritative runtime project-state and execution-tracking document for Unspent. It is subordinate to the root agent rules and does not override approved product intent, requirements, brand decisions or non-negotiable RSD constraints.

Read alongside [unspent_PRODUCT_DESCRIPTION.md](unspent_PRODUCT_DESCRIPTION.md), [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md), [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md), [unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md](unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md) and the RSD foundations.

## 1. Current state and execution control

| Field | Status |
|---|---|
| Phase | Remaining V1 implementation complete |
| Current focus | The Unspent-owned catalogue, catalogue search, recording, questionnaire, pots, dashboard, recurrence and encouragement domains are implemented. Plus and intra-bank transfers are V2. Admin portal implementation is in place. Signed-in manual checks still need the administrator password. |
| Project documents | Product description, brand guidelines, approved product requirements, user-profile questionnaire, approved authentication domain documents, implemented catalogue domain documents, catalogue access paths, implemented catalogue search domain documents and access paths, approved pricing catalogue specification, UK price catalogue seed workbook, approved recording domain documents, recording access paths, implemented questionnaire, recurrence, dashboard, pots and encouragement domain documents and access paths, approved admin portal domain documents and access paths, and this live status tracker are available in `docs/`. |
| Repository setup | Canonical RSD structure is present and pushed to `https://github.com/chris-proffyn/unspent`. Owner-authorised scaffolding uses npm workspaces, Expo for iOS/Android, Next.js for web, shared `ui`/`data`/`utils` packages, Jest, lint, typecheck and GitHub Actions. Local quality checks and remote CI run `51097282878` passed. The development Supabase project is provisioned. Catalogue tables, recorded-event tables, questionnaire tables, pots tables, recurrence tables, admin tables and owner-only RLS are applied. Admin catalogue and questionnaire-definition policies are applied. Netlify is not provisioned. |
| Feature development | **Remaining V1 domains implemented.** The Unspent-owned catalogue, catalogue search, recording, questionnaire, pots, dashboard, recurrence and encouragement are implemented. Alias matching waits until alias values are supplied. Admin portal implementation is in place. Signed-in manual checks still need the administrator password. |
| Payment integration | **V2.** Plus and intra-bank transfers are out of V1. Live payments remain blocked pending V2 feasibility, authorisation and safety discovery. |
| Permitted work | Remaining V1 domains, including live catalogue search, are implemented. Do not start Plus or bank transfers. Do not invent alias values. Password-reset completion remains on hold. Admin portal coding is authorised. Admin portal implementation is in place. |
| Next decision | Complete signed-in admin portal manual checks. V1 verification and release readiness. Password-reset completion remains on hold. The updated Unspent privacy policy is needed before production launch. Alias values for catalogue search remain outstanding. |

### State control rules

- Feature implementation must not begin merely because requirements and tracker files now exist. The requirements baseline is approved. Applicable TBC decisions for a feature must be resolved when that feature build begins, in the relevant domain specification, before implementation.
- Report missing or conflicting documents and unresolved requirements; do not invent decisions.
- Work through approved tasks one at a time, with the RSD understand, summarise, plan, execute/test and document sequence.
- All project-specific documents use the `unspent_` prefix and live in `docs/`. Read all existing project-specific Markdown at session start.
- V1 records and allocates unspent amounts. It does not include Plus or intra-bank transfers. Those are V2. Unspent never holds customer funds.
- The proposed delivery sequence below is not an authorisation to begin coding.
- Mark work complete only when the required artefact, review, finished implementation and/or verification evidence exists. Do not infer completion from a plan or a folder name.
- Cursor or other coding agents may update this live tracker directly when a task has completed. The owner authorised that on 22 December 2026.

## 2. Product decisions and known constraints

### Confirmed inputs

- Unspent: iOS and Android mobile application for recognising and recording avoided spending/lower-cost alternatives.
- Tagline: Didn't spend it? See it, Save it.
- Visual catalogue; Unspent-owned default prices, including street prices and supermarket or other lower-cost alternative prices where applicable; Open Food Facts optional enrichment and imagery; Open Prices optional price research; user price adjustments and favourites.
- Live catalogue search: when a user starts typing an item name, Unspent displays matching items from the Unspent catalogue. Search is implemented. Alias matching waits until alias values are supplied.
- Recurring savings opportunities with user confirmation; real-time daily, weekly, monthly and lifetime dashboard.
- Personal pots/goals and allocation of recorded unspent amounts.
- Encouragement, unspending examples and product direction for insights/challenges.
- V2 Plus at £1.99/month; intra-bank aggregated transfers between accounts the user already owns. Unspent never holds funds.
- Logo direction: classic U-shaped pocket with two coins; agreed brand palette: Jade, Lime, Forest and Off-white. The product owner approved the artwork pack in `packages/ui/assets/unspent-logo-assets` on 22 December 2026. Personality and application UI typography remain proposed. Tagline lockups still use the earlier comma punctuation.
- Owner decision on 22 December 2026: Plus and intra-bank transfers are V2, not V1.
- Questionnaire: include it; show on first launch and later launches until answered or dismissed; start with a maximum of 3 goals from the approved catalogue; Q2 habits have no selection cap; frequency, category, GBP weekly-target and reminder lists are approved as written; after user confirmation, answers may create starting favourites, pots and recurring opportunities; motivational preferences later. Validation of completion time, abandonment and usefulness can happen later. If Subscriptions is selected, Q3 lists published catalogue subscription items and allows custom names. Subscription saving choices are reduce overall subscription spend, or just keep track for now.
- RSD architecture, design, data, testing, governance and development baseline; configurable project choices and exceptions require authorisation.
- Owner-authorised application stack for bootstrap: Expo for iOS/Android, Next.js for web, npm workspaces.
- Launch assumptions: UK, GBP, 18+, and anyone interested in improving their financial management. Age is checked by self-declaration. A UK bank account holder is not required for V1.

### Not yet confirmed

- Requirements baseline is approved as of 22 December 2026. Owner answers are recorded in section 9, with several items still TBC until the related feature build begins.
- US-D01 is confirmed: UK, GBP, 18+, and anyone interested in improving their financial management. Age is checked by self-declaration. A UK bank account holder is not required for V1.
- US-D03 catalogue specification is approved with the recorded review decisions. Catalogue coding was authorised on 22 December 2026. The Unspent-owned catalogue is implemented.
- US-D04 backdating is confirmed: a user can record an unspent event for a date earlier than today. There is no limit on how far back the user may go. Zero/negative UI handling is confirmed: if actual spend equals or exceeds expected spend, Unspent does not record an event, tells the user the amount is not a saving, and asks them to change the amounts. If a user records the same item again, Unspent asks them to confirm; if they confirm, the repeat event is allowed. A retry of the same submission keeps the first confirmed recording and does not create a second event. Users have full CRUD capabilities for recorded events. For existing events, a user can update or delete an event only where an account transfer including that item has not taken place. Partial saving based on questionnaire answers or real-time questions is deferred until those later domains are specified. Until then, recording does not offer that partial-saving flow. A user cannot record an unspent event for a date later than today. A user can record today or an earlier date only. Recorded unspent amounts are stored as integer pence. A recorded event keeps the richer snapshot: comparison inputs, item identity, quantity, currency, calculation method, provenance, confirmed amount and event date. The multipack rule is adopted. Currency and amount input are validated. Recurring-event exclusion and dashboard/allocation recalculation are deferred until those later domains are specified.
- US-D05 recurrence frequencies are decided: daily, weekly and monthly. A missed, dismissed or declined recurring prompt does not record a saving. Scheduling, timezone, notification channels and remaining preference behaviour remain unanswered.
- US-D06 remaining period and insight items are TBC. Week start Monday and the daily/weekly/monthly/lifetime periods were stated. Dashboard periods use the user's device local timezone.
- US-D07 pot and allocation logic was left for a later decision. On 22 December 2026 the owner decided that the owner will decide those rules. Cursor must not invent them. The rules themselves remain unconfirmed.
- US-D08, US-D09 and US-D12 remain TBC.
- US-D10 working minimum of £10 and weekly or monthly aggregation were stated; remaining transfer controls are TBC and transfers are V2.
- US-D11 is confirmed: usual Supabase authentication; in-app password reset only; immediate confirmed account deletion; normal-UI data viewing only; no download or export; privacy-policy update before production; privacy or terms acceptance before account creation; Supabase and Resend as the only V1 processors; 6-month retention for unused account data and logs; no legal review required before V1 launch; admin support for locked-out accounts and account disable, without restoring access if the account email is lost. On 22 December 2026 the owner approved the admin portal scope and the admin portal domain specification, and authorised admin portal coding.
- Questionnaire item 6 is decided: include the questionnaire; validation can happen later.
- Remaining TBC decisions stay open until the related feature build begins. They block implementation of those features until resolved in the relevant specification. Cursor must not invent the missing rules.
- Brand personality and application UI typography remain proposed. Exported tagline lockups still use the previous comma punctuation.

For full decision detail, use the decision register in the product requirements document (US-D01–US-D12).

## 3. Documentation and project bootstrap

- [x] Product concept, mission and tagline captured in `unspent_PRODUCT_DESCRIPTION.md`.
- [x] Agreed logo concept and palette and proposed brand voice captured in `unspent_BRAND_GUIDELINES.md`.
- [x] Project-specific filename convention established.
- [x] RSD documentation archive adapted to reference all Unspent-specific documentation, with root `.cursorrules` and `AGENTS.md`.
- [x] Product owner reports extracting the documentation bundle into the project root.
- [x] Initial draft `unspent_PRODUCT_REQUIREMENTS.md` created.
- [x] Initial live `unspent_PROJECT_STATUS_TRACKER.md` created.
- [x] `unspent_USER_PROFILE_QUESTIONNAIRE.md` is present. Owner decisions for questions 1 to 6 are recorded.
- [x] Confirm latest standalone project documents are placed in the repository's `docs/` directory.
- [x] Verify root agent rules and canonical RSD directory structure in actual repository, including `apps/`, `packages/`, `supabase/` as applicable to authorised bootstrap.
- [ ] Verify repository state, version control, development tooling, environments and CI setup before marking bootstrap complete. Local tooling, GitHub version control and remote CI are verified. The development Supabase project is provisioned. Netlify is not provisioned.
- [x] Review, refine and approve the V1 product requirements; resolve or explicitly defer each relevant decision. The owner approved the V1 baseline on 22 December 2026. Remaining TBC items stay open until the related feature build begins. Plus and intra-bank transfers are documented as V2.
- [ ] Confirm brand personality and finalise brand assets in time for approved implementation/UI work. Logo artwork is approved. Personality remains proposed. Tagline lockups still need the approved question-mark punctuation.
- [ ] Author relevant feature/domain specifications and obtain approval before development of each capability. The authentication domain specification was approved on 22 December 2026. The source-led catalogue and pricing domain specification was approved and implemented. The pricing catalogue specification is approved. Catalogue coding was authorised on 22 December 2026 and the Unspent-owned catalogue is implemented. The recording domain specification is approved. The recording section 6 implementation details are accepted. Recording coding was authorised on 22 December 2026 and recording is implemented. The questionnaire, recurrence, dashboard, pots and encouragement domain specifications were approved on 22 December 2026. Their section 6 implementation details are accepted. Coding for those domains is authorised. The admin portal domain specification was approved on 22 December 2026. Admin portal coding was authorised on 22 December 2026. Admin portal implementation is in place. Signed-in manual checks still need the administrator password.

## 4. Proposed delivery sequence and execution tracking

This is a high-level, capability-based work breakdown; it is not an implementation task map, estimate or approved commitment to dates. Break down approved capabilities into numbered domain summaries, implementation task documents and test plans when authorised.

### 4.1 Product discovery and feasibility (current phase)

- [x] Review and approve product requirements v0.5. The owner approved the V1 baseline on 22 December 2026. Remaining TBC items stay open until the related feature build begins. Plus and intra-bank transfers are V2.
- [ ] Confirm launch assumptions, target user, V1 tier entitlements and key business rules (US-D01, US-D02). US-D01 is confirmed: UK, GBP, 18+, and anyone interested in improving their financial management. Age is checked by self-declaration. A UK bank account holder is not required for V1. US-D02: V1 has all launch features and no money movement; Plus and intra-bank transfers are V2; V2 Plus is monthly via the app store; viability TBC.
- [x] Resolve item/pricing data feasibility, licence/attribution, catalogue approach and fallback (US-D03). On 22 December 2026 the owner approved the pricing catalogue specification with the recorded review decisions. Catalogue coding was authorised on 22 December 2026. The Unspent-owned catalogue is implemented.
- [ ] Resolve amount, recurrence, period and pot/allocation semantics (US-D04–US-D07). US-D04 partial access and partial amounts were stated. If a user records the same item again, Unspent asks them to confirm; if they confirm, the repeat event is allowed. A retry of the same submission keeps the first confirmed recording and does not create a second event. Users have full CRUD capabilities for recorded events. For existing events, a user can update or delete an event only where an account transfer including that item has not taken place. A user can record an unspent event for a date earlier than today. There is no limit on how far back the user may go. Partial saving is deferred until the questionnaire and real-time questions are specified. A user cannot record an unspent event for a date later than today. Recorded unspent amounts are stored as integer pence. A recorded event keeps the richer snapshot: comparison inputs, item identity, quantity, currency, calculation method, provenance, confirmed amount and event date. The multipack rule is adopted. Currency and amount input are validated. Recurring-event exclusion and dashboard/allocation recalculation are deferred until those later domains are specified. US-D05 is unanswered. US-D07 was not decided and must not be invented.
- [ ] Confirm V1 insights/challenges and final brand/user-facing assets (US-D08). Marked TBC and deferred until that feature is built. Tagline punctuation is confirmed. Logo artwork is approved.
- [ ] Start payment feasibility discovery for V2 Plus and intra-bank transfers (US-D09, US-D10). US-D09 is TBC. US-D10 weekly or monthly aggregation and a working £10 minimum were stated:
  - [ ] Assess supported intra-bank transfers between the user's existing accounts.
  - [ ] Verify payment initiation/authorisation, eligible banks/accounts and automation/aggregation capabilities.
  - [ ] Assess provider terms, costs, subscription economics and operational/security/regulatory dependencies.
  - [ ] Define transfer state model, duplicate prevention, reconciliation, retry/uncertain outcome and no-custody safeguards.
  - [ ] Validate the proposed workflow in a suitable provider sandbox where available and authorised.
  - [ ] Approve feasibility outcome and chosen V2 implementation approach, or obtain an explicit product decision if blocked.
- [ ] Approve authentication/privacy/security decisions and release criteria (US-D11, US-D12). US-D11 is recorded. US-D12 is TBC. The updated Unspent privacy policy is required before production launch.

### 4.2 Authorised repository/bootstrap and foundations

- [ ] Confirm whether project bootstrap is complete or authorise completion under the RSD bootstrap guide. Scaffolding is in place. The development Supabase project is provisioned. Netlify remains outstanding.
- [x] Set up/verify the RSD shared web/mobile, UI, data and utility structure and approved backend tooling. Shared packages and app shells exist. The development Supabase project is provisioned.
- [ ] Verify development/testing environments, version control and CI gates. Local lint, Jest, typecheck and web build passed. Remote CI passed on `main`. The development Supabase project is provisioned. Netlify is not yet provisioned.
- [ ] Define approved shared brand-token mapping, accessibility approach and reusable interface components.
- [x] Specify and approve authentication, permissions and account lifecycle (US-F01–02). Approved documents: `unspent_AUTHENTICATION_DOMAIN.md`, `unspent_AUTHENTICATION_DOMAIN_SUMMARY.md`, `unspent_AUTHENTICATION_IMPLEMENTATION_TASKS.md`.
- [ ] Implement and verify the authorised foundational capabilities. Authentication journeys except password-reset completion are implemented. Password-reset completion remains on hold.

### 4.3 Core unspent tracking

- [x] Specify and approve item catalogue, pricing integration, manual adjustment and favourites (US-F10–14). Approved documents: `unspent_CATALOGUE_DOMAIN.md`, `unspent_CATALOGUE_DOMAIN_SUMMARY.md`, `unspent_CATALOGUE_IMPLEMENTATION_TASKS.md`. Catalogue coding was authorised on 22 December 2026. The source-led catalogue was implemented. On 22 December 2026 the owner approved `unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md`. Catalogue coding was authorised on 22 December 2026. The Unspent-owned catalogue is implemented.
- [x] Specify and approve event and exact-amount recording/history/correction rules (US-F20–22). Approved documents: `unspent_RECORDING_DOMAIN.md`, `unspent_RECORDING_DOMAIN_SUMMARY.md`, `unspent_RECORDING_IMPLEMENTATION_TASKS.md`. On 22 December 2026 the owner confirmed: for an avoided purchase, unspent = expected spend minus actual spend, where actual spend is zero; for a lower-cost alternative, unspent = expected spend minus actual spend, where the difference is positive. If actual spend equals or exceeds expected spend, Unspent does not record an event, tells the user the amount is not a saving, and asks them to change the amounts. If a user records the same item again, Unspent asks them to confirm; if they confirm, the repeat event is allowed. A retry of the same submission keeps the first confirmed recording and does not create a second event. `US-F21` history and `US-F22` correction are confirmed. Users have full CRUD capabilities for recorded events. For existing events, a user can update or delete an event only where an account transfer including that item has not taken place. A user can record an unspent event for a date earlier than today. There is no limit on how far back the user may go. Partial saving is deferred until the questionnaire and real-time questions are specified. A user cannot record an unspent event for a date later than today. Recorded unspent amounts are stored as integer pence. A recorded event keeps the confirmed price and the event date. History can show those. Currency and amount input are validated. Recurring-event exclusion and dashboard/allocation recalculation are deferred until those later domains are specified.
- [x] Create domain summaries, implementation tasks and test plans. Recording domain summary, implementation tasks and access paths are in `docs/`.
- [x] Implement and verify visual item discovery and default price behaviour. Catalogue browsing, GBP default estimates, missing-price handling and source-failure handling were verified on 22 December 2026. Coffee or drinks on the go, Lunch on the go, and Takeaways or meals out no longer list supermarket grocery products. That implementation is source-led and is not the target catalogue.
- [x] Migrate and verify the Unspent-owned catalogue, including street and supermarket or alternative prices, category icons, and independence from recent Open Prices observations. The 185-entry catalogue is published in Supabase. Snacks include KitKat 4 Finger. Travel or taxis lists Unspent items. Estimates are labelled. Open Prices is not fetched in the user journey.
- [x] Implement and verify user adjustments, favourites and confirmed unspent events. Catalogue price adjustments, favourites and custom items are implemented. Confirmed unspent events are implemented: avoided purchases, lower-cost alternatives, history, update and delete.
- [x] Verify source fallback, privacy, accessibility, duplicate handling and calculation accuracy. Catalogue source fallback and owner-only catalogue access were verified. Recording duplicate handling and calculation accuracy were verified on 22 December 2026.
- [x] Specify, approve and implement live catalogue search (`US-F15`). Approved documents: `unspent_CATALOGUE_SEARCH_DOMAIN.md`, `unspent_CATALOGUE_SEARCH_DOMAIN_SUMMARY.md`, `unspent_CATALOGUE_SEARCH_IMPLEMENTATION_TASKS.md`. Search uses the Unspent catalogue, substring matching, ignored case, spaces and punctuation, a 3-character minimum, category metadata, custom items and alphabetical results. Alias matching waits until alias values are supplied. Search does not use a live Open Food Facts query.

### 4.4 Recurring opportunities and dashboards

- [x] Specify and approve recurrence, prompts/confirmation and notification settings (US-F30–32). Approved documents: `unspent_RECURRENCE_DOMAIN.md`, `unspent_RECURRENCE_DOMAIN_SUMMARY.md`, `unspent_RECURRENCE_IMPLEMENTATION_TASKS.md`. Coding is authorised.
- [x] Specify and approve dashboard periods, aggregation and state visibility (US-F40–42). Approved documents: `unspent_DASHBOARD_DOMAIN.md`, `unspent_DASHBOARD_DOMAIN_SUMMARY.md`, `unspent_DASHBOARD_IMPLEMENTATION_TASKS.md`. Coding is authorised.
- [x] Implement and verify approved recurrence/confirmation flows. Daily opportunities, in-app prompts, confirm, decline, pause, change, discontinue and reminder preferences were verified on 22 December 2026.
- [x] Implement and verify daily, weekly, monthly and lifetime dashboard totals. Recorded and allocated totals are shown separately for the current day, week, month and lifetime.
- [x] Test missed/declined confirmations, duplicate submissions, time boundaries, correction and error scenarios. A declined prompt did not record a saving. Confirmed occurrences use a stable submission key. Dashboard week start is Monday in the device local timezone.

### 4.5 Pots, allocations and engagement

- [x] Specify and approve virtual pot/goal structure, split/rounding rules and allocation lifecycle (US-F50–52). Approved documents: `unspent_POTS_DOMAIN.md`, `unspent_POTS_DOMAIN_SUMMARY.md`, `unspent_POTS_IMPLEMENTATION_TASKS.md`. Coding is authorised.
- [x] Specify and approve positive reinforcement, examples, insights and challenges (US-F60–61). Approved documents: `unspent_ENCOURAGEMENT_DOMAIN.md`, `unspent_ENCOURAGEMENT_DOMAIN_SUMMARY.md`, `unspent_ENCOURAGEMENT_IMPLEMENTATION_TASKS.md`. V1 includes reinforcement and illustrative examples. Challenges and personalised insights are not in V1. Coding is authorised.
- [x] Specify and approve the user-profile questionnaire. Approved documents: `unspent_QUESTIONNAIRE_DOMAIN.md`, `unspent_QUESTIONNAIRE_DOMAIN_SUMMARY.md`, `unspent_QUESTIONNAIRE_IMPLEMENTATION_TASKS.md`. Coding is authorised. Partial saving stays deferred for V1.
- [x] Implement and verify approved goal/allocations and engagement features. Pots, allocations, questionnaire journeys, reinforcement and illustrative examples were verified on 22 December 2026.
- [x] Ensure recorded and allocated values remain distinct. Bank-transferred values apply in V2.

### 4.6 Plus and intra-bank transfers (V2)

- [ ] Complete payment feasibility gate in section 4.1 before real payment development.
- [ ] Specify and approve entitlement/billing/lifecycle requirements (US-F70–72).
- [ ] Specify and approve account eligibility, source/destination, consent, aggregation and transfer behaviour (US-F80–85).
- [ ] Specify provider integration, authorisation, security, idempotency, reconciliation and recovery test cases.
- [ ] Implement and verify Plus subscription and entitlement handling.
- [ ] Implement and verify approved supported account connection and transfer setup.
- [ ] Implement and verify approved summarised/aggregated transfers between existing user-owned accounts within the same bank.
- [ ] Verify no-custody architecture, authorisation, pending/uncertain states, failed/cancelled requests, duplicate prevention and successful reconciliation.
- [ ] Complete required partner, legal/regulatory, production/security and operational reviews before enabling live bank transfers.

### 4.7 V1 verification and release readiness

- [ ] Review implemented features against the approved requirements and brand guidance; report deviations.
- [ ] Complete agreed unit, integration, regression and manual test plans. Provider sandbox tests apply to V2.
- [ ] Verify target-platform mobile flows, accessibility and error states.
- [ ] Verify privacy/security and production readiness gates for V1. Subscription and payment controls apply to V2.
- [ ] Confirm V1 does not include Plus or intra-bank transfers. Those remain V2.
- [ ] Confirm required brand artwork and copy; validate actual design tokens and accessibility.
- [ ] Complete release acceptance review, documentation and operational/support readiness.
- [ ] Obtain product-owner authorisation for launch.

## 5. Risks, dependencies and blockers

| ID | Risk or dependency | Status | Next action |
|---|---|---|---|
| US-R01 | Requirements baseline is approved. Remaining TBC decisions stay open until the related feature build begins. | Open | Resolve each TBC item in the relevant domain specification before implementing that feature. |
| US-R02 | Plus and intra-bank transfers are V2. Feasibility is TBC. | Open | Do not start payment work in V1. Complete V2 feasibility before any live payment implementation. |
| US-R03 | Transaction costs, bank/provider coverage and Plus economics are unverified. | Open | Assess commercial/operational feasibility against £1.99/month model. |
| US-R04 | The Unspent-owned catalogue is implemented from the 185-entry workbook. Some starter prices are unverified estimates. | Open | Keep suggested prices labelled as defaults or estimates. Do not invent source prices. Production licensing review remains outstanding. |
| US-R05 | Recording, allocation, transfer eligibility and real transfer state could be confused or double-counted without domain rules. | Open | Approve exact monetary semantics and ledger/state models; test consistency. |
| US-R06 | The development Supabase project is provisioned. Netlify is not provisioned. Local scaffolding, GitHub remote and CI are in place. | Open | Provision Netlify when web hosting is needed. |
| US-R07 | Logo artwork is approved. Personality remains proposed. Tagline lockups still use the previous comma punctuation. | Open | Update tagline lockups to the approved question-mark tagline before using them. |
| US-R08 | Privacy, security, payment/regulatory and production readiness obligations are not yet verified. `US-D11` is recorded. The public privacy policy still needs to be updated for Unspent before production launch. | Blocking production launch | Update the privacy policy to align with Unspent before production. Complete remaining production-readiness checks. V2 payment review remains separate. |

## 6. Next actions

1. Remaining V1 domains, including live catalogue search, are implemented. Continue V1 verification and release readiness.
2. Complete signed-in admin portal checks of overview counts, user disable and enable, catalogue maintenance, questionnaire maintenance and audit. Sign in locally as the seeded administrator. Do not sign the consumer apps out as part of that check unless needed.
3. Supply alias values before alias matching is added. Do not invent aliases.
4. Finish remaining authentication verification. Password-reset completion is on hold.
5. Update the privacy policy to align with Unspent before production launch.
6. Update the approved tagline lockups to "Didn't spend it? See it, Save it."
7. Provision Netlify when web hosting is needed.

## 7. Update protocol

At each new session, read this tracker and all current project-specific documentation. Report the phase, current permitted work, blocker and next authorised task. At completion, update this tracker with changed task checkboxes, implemented behaviour, verification evidence and new risks/decisions. The owner authorised direct tracker updates for completed tasks on 22 December 2026.

A task is not complete until its required approval, implementation and test/verification evidence (as applicable) exist. Keep only one live status tracker for Unspent. Do not turn a proposal, intended plan or unverified repository claim into a completed item.

## 8. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Initial tracker created. Recorded confirmed documentation progress and reported archive extraction; identified remaining approval/feasibility gates and proposed capability sequence. No coding, provider feasibility or bootstrap verification claimed. |
| 0.2 | 22 December 2026 | Recorded authorised repository scaffolding: canonical structure, Expo/Next.js app shells, shared packages, local lint/Jest/typecheck/web build, and CI workflow. Noted the proposed user-profile questionnaire as unapproved. Requirements remain draft. External environments not provisioned. Feature development remains blocked. |
| 0.3 | 22 December 2026 | Recorded GitHub remote `chris-proffyn/unspent` and successful CI run on `main`. Bootstrap remains incomplete until development environments are provisioned. Feature development remains blocked. |
| 0.4 | 22 December 2026 | Recorded owner decisions: question-mark tagline, questionnaire answers 1/2/5, and deferral of Plus and bank transfers past the first launch. Requirements still need the owner's V1 scope edit. Several decisions remain TBC. Logo artwork is not approved. Feature development remains blocked. |
| 0.5 | 22 December 2026 | Recorded owner approval of the logo artwork pack. Remaining TBC items are deferred until the related features are built. Tagline lockups still need the approved question-mark punctuation. Feature development remains blocked. |
| 0.6 | 22 December 2026 | Recorded US-D01: UK, GBP, 18+, anyone interested in improving their financial management, and the user must be a UK bank account holder. Feature development remains blocked. |
| 0.7 | 22 December 2026 | Recorded questionnaire item 3 as approved: the frequency, category, GBP weekly-target and reminder lists already written in the questionnaire. Feature development remains blocked. |
| 0.8 | 22 December 2026 | Recorded questionnaire item 4: after user confirmation, answers may create starting favourites, pots and recurring opportunities. Feature development remains blocked. |
| 0.9 | 22 December 2026 | Recorded questionnaire item 6: include the questionnaire; validation of completion time, abandonment and usefulness can happen later. Feature development remains blocked. |
| 1.0 | 22 December 2026 | Reclassified Plus and intra-bank transfers as V2 across the product documents. V1 records and allocates; it does not move money. Feature development remains blocked. |
| 1.1 | 22 December 2026 | Recorded owner approval of the V1 requirements baseline. Remaining TBC items stay open until the related feature build begins. First domain specification authorised. Supabase and Netlify will be provisioned later. Feature implementation remains blocked until the first domain specification is approved. |
| 1.2 | 22 December 2026 | Drafted the authentication and account lifecycle domain specification, summary and implementation tasks. Awaiting owner review. Feature implementation remains blocked. |
| 1.3 | 22 December 2026 | Recorded owner approval of the authentication domain specification. Implementation remains blocked pending blocking open decisions and coding authorisation. A development Supabase project is not required until live authentication verification. |
| 1.4 | 22 December 2026 | Recorded owner `US-D11` decisions. Implementation remains blocked pending eligibility-check decisions and coding authorisation. The updated privacy policy is required before production launch. |
| 1.5 | 22 December 2026 | Recorded that age is checked by self-declaration and that a UK bank account holder is not required for V1. Implementation remains blocked pending coding authorisation. |
| 1.6 | 22 December 2026 | Recorded owner authorisation to begin authentication coding. Live verification still needs a development Supabase project. |
| 1.7 | 22 December 2026 | Recorded that the development Supabase project is provisioned. Netlify remains unprovisioned. Live authentication checks have started; password-reset completion is on hold. |
| 1.8 | 22 December 2026 | Recorded owner approval of the catalogue and pricing domain specification and authorisation to begin catalogue coding, including creation of the user price-override table. |
| 1.9 | 22 December 2026 | Recorded completed catalogue implementation and verification, including migrations, RLS, mobile catalogue journeys, UK source coverage and quality gates. Later recording and other capabilities remain blocked. The owner authorised direct tracker updates when a task has completed. |
| 1.10 | 22 December 2026 | Recorded the catalogue category correction: supermarket grocery products are unsuitable for Coffee or drinks on the go, Lunch on the go, and Takeaways or meals out. Those categories show the category itself and ask the user to enter a price. Later recording and other capabilities remain blocked. |
| 1.11 | 22 December 2026 | Recorded live catalogue search (`US-F15`) as a later task. When a user starts typing an item name, Unspent will display matching items. Implementation is deferred. |
| 1.12 | 22 December 2026 | Drafted the recording domain specification, summary and implementation tasks. Awaiting owner review. Recording coding is not authorised. `US-D04` open rules remain TBC. |
| 1.13 | 22 December 2026 | Recorded the confirmed recording amount rules: for an avoided purchase, unspent = expected spend minus actual spend, where actual spend is zero; for a lower-cost alternative, unspent = expected spend minus actual spend, where the difference is positive. Recording coding remains unauthorised. |
| 1.14 | 22 December 2026 | Recorded that if actual spend equals or exceeds expected spend, Unspent does not record an event, tells the user the amount is not a saving, and asks them to change the amounts. Recording coding remains unauthorised. |
| 1.15 | 22 December 2026 | Recorded that if a user records the same item again, Unspent asks them to confirm. If they confirm, the repeat event is allowed. Recording coding remains unauthorised. |
| 1.16 | 22 December 2026 | Recorded that a retry of the same submission keeps the first confirmed recording and does not create a second event. Recording coding remains unauthorised. |
| 1.17 | 22 December 2026 | Recorded confirmed `US-F21`: maintain a history of the user's confirmed recorded events. Recording coding remains unauthorised. |
| 1.18 | 22 December 2026 | Recorded confirmed `US-F22`: permit correction of records. Detailed correction rules remain open. Recording coding remains unauthorised. |
| 1.19 | 22 December 2026 | Recorded that users have full CRUD capabilities for recorded events. For existing events, a user can update an event only where an account transfer including that item has not taken place. Recording coding remains unauthorised. |
| 1.20 | 22 December 2026 | Recorded that a user cannot delete an event after an account transfer including that item has taken place. Recording coding remains unauthorised. |
| 1.21 | 22 December 2026 | Recorded that a user can record an unspent event for a date earlier than today. How far back a user may go remains open. Recording coding remains unauthorised. |
| 1.22 | 22 December 2026 | Recorded that there is no limit on how far back a user may record an unspent event. Recording coding remains unauthorised. |
| 1.23 | 22 December 2026 | Recorded that partial saving is deferred until the questionnaire and real-time questions are specified. Until then, recording does not offer a partial-saving flow based on questionnaire answers or real-time questions. Recording coding remains unauthorised. |
| 1.24 | 22 December 2026 | Recorded that a user cannot record an unspent event for a date later than today. A user can record today or an earlier date only. Recording coding remains unauthorised. |
| 1.25 | 22 December 2026 | Recorded that recorded unspent amounts are stored as integer pence. Recording coding remains unauthorised. |
| 1.26 | 22 December 2026 | Recorded that a recorded event does not need the proposed date/time, currency, original calculation inputs and price-provenance bundle. A recorded event records the confirmed price at the time of entry. Recording coding remains unauthorised. |
| 1.27 | 22 December 2026 | Recorded that a recorded event keeps the confirmed price and the event date. History can show those. Recording coding remains unauthorised. |
| 1.28 | 22 December 2026 | Recorded currency and amount validation for recording. Recurring-event exclusion and dashboard/allocation recalculation are deferred until those later domains are specified. Recording coding remains unauthorised. |
| 1.29 | 22 December 2026 | Recorded owner approval of the recording domain specification. Recording coding is not authorised. |
| 1.30 | 22 December 2026 | Recorded acceptance of the recording section 6 implementation details. Recording coding is not authorised. |
| 1.31 | 22 December 2026 | Recorded the Unspent-owned catalogue direction. Open Food Facts is optional enrichment. Open Prices is optional price research, not the catalogue authority. The draft pricing catalogue specification is not approved. The implemented source-led catalogue remains in the codebase. Catalogue migration is not authorised. Recording coding remains unauthorised. |
| 1.32 | 22 December 2026 | Recorded owner approval of the pricing catalogue specification and the review decisions. Catalogue coding is not authorised. Recording coding remains unauthorised. |
| 1.33 | 22 December 2026 | Recorded owner authorisation to begin Unspent catalogue coding and the completed first implementation: published 185-entry Supabase catalogue, street-price defaults, labelled estimates, supermarket or alternative comparisons, category icons, and no Open Prices fetch in the user journey. Recording coding remains unauthorised. |
| 1.34 | 22 December 2026 | Recorded owner authorisation to begin recording coding and the completed recording implementation: avoided purchases, lower-cost alternatives, history, update, delete, repeat confirmation, multipack confirmation and owner-only RLS. |
| 1.35 | 22 December 2026 | Drafted questionnaire, recurrence, dashboard, pots and encouragement domain specifications, summaries and implementation tasks for owner review. Those drafts are not approved. Coding for those domains is not authorised. Open `US-D05`, remaining `US-D06`, `US-D07` and `US-D08` items remain unresolved. |
| 1.36 | 22 December 2026 | Recorded that partial saving stays deferred for V1; starting questionnaire favourites may be created when the questionnaire is implemented; starting pots and recurring opportunities wait until those domains are implemented; and the owner will decide the `US-D07` pot and allocation rules. Remaining V1 specification drafts are not approved. Coding for those domains is not authorised. |
| 1.37 | 22 December 2026 | Recorded that Q4 spending-context answers are stored only; V1 recurring opportunities use daily, weekly and monthly frequencies; a missed, dismissed or declined recurring prompt does not record a saving; and dashboard periods use the user's device local timezone. Remaining V1 specification drafts are not approved. Coding for those domains is not authorised. |
| 1.38 | 22 December 2026 | Recorded user-chosen recurrence due day and time; in-app prompts with optional device notifications; dashboard recalculation from remaining confirmed events; and manual allocation to one or more pots. Remaining V1 specification drafts are not approved. Coding for those domains is not authorised. |
| 1.39 | 22 December 2026 | Recorded duplicate-occurrence handling, separate same-item recording confirmation, V1 recurrence management journeys, and pot name with optional target amount and date. Remaining V1 specification drafts are not approved. Coding for those domains is not authorised. |
| 1.40 | 22 December 2026 | Recorded allocation handling after event update or delete, over-target allocations, pot edit and archive, current-period dashboard viewing, and V1 encouragement limited to reinforcement and illustrative examples. Remaining V1 specification drafts are not approved. Coding for those domains is not authorised. |
| 1.41 | 22 December 2026 | Recorded integer-pence allocations, user-chosen allocation reduction, moving allocations between pots, and distinct recorded and allocated totals. Remaining V1 specification drafts are not approved. Coding for those domains is not authorised. |
| 1.42 | 22 December 2026 | Recorded owner approval of the questionnaire, recurrence, dashboard, pots and encouragement domain specifications and acceptance of their section 6 implementation details. Coding for those domains is not authorised. |
| 1.43 | 22 December 2026 | Recorded owner authorisation to begin coding for the remaining V1 domains, including migration scripts and test confirmations. |
| 1.44 | 22 December 2026 | Recorded completed implementation and verification of the questionnaire, pots, dashboard, recurrence and encouragement domains. |
| 1.45 | 22 December 2026 | Recorded owner approval of catalogue search, the confirmed match rules, search coding authorisation, and completed search implementation and verification. Alias matching remains deferred. |
| 1.46 | 22 December 2026 | Recorded the owner decision to remove the questionnaire Q2 habit-selection cap. Q1 goals stay capped at three. |
| 1.47 | 22 December 2026 | Recorded the owner decision that questionnaire subscriptions are listed from the catalogue, with custom names allowed. Subscription saving choices are reduce overall subscription spend or just keep track for now. |
| 1.48 | 22 December 2026 | Drafted admin portal domain, summary, implementation tasks and access-path documents, including catalogue and questionnaire maintenance. Admin portal coding is not authorised. |
| 1.49 | 22 December 2026 | Recorded owner admin-portal decisions: questionnaire maintenance covers the definition only; catalogue maintenance includes an item editor and controlled import; catalogue changes edit published items directly. Admin portal coding is not authorised. |
| 1.50 | 22 December 2026 | Recorded owner approval of admin portal scope, acceptance of section 6, and the remaining review decisions for role grant and revoke, disable, questionnaire storage, deferred MFA, local hosting and confirmed counts. Specification approval and coding authorisation remain outstanding. |
| 1.51 | 22 December 2026 | Recorded owner approval of the admin portal domain specification and the updated requirements wording. Admin portal coding is not authorised. |
| 1.52 | 22 December 2026 | Recorded owner authorisation to begin admin portal coding. |
| 1.53 | 22 December 2026 | Recorded admin portal implementation, quality gates, live access checks and signed-out browser checks. Signed-in manual checks still need the administrator password. |
