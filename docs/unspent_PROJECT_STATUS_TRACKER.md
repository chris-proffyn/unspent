# Unspent Project Status Tracker

**Version:** 0.3  
**Date:** 22 December 2026  
**Status:** Live project tracker. Repository scaffolding is in place. Product requirements remain a draft pending owner review. Feature development is still blocked.

This is the authoritative runtime project-state and execution-tracking document for Unspent. It is subordinate to the root agent rules and does not override approved product intent, requirements, brand decisions or non-negotiable RSD constraints.

Read alongside [unspent_PRODUCT_DESCRIPTION.md](unspent_PRODUCT_DESCRIPTION.md), [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md), [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) and the RSD foundations.

## 1. Current state and execution control

| Field | Status |
|---|---|
| Phase | Product discovery and requirements definition / project bootstrap |
| Current focus | Review and approve V1 product requirements; resolve key scope and feasibility dependencies. |
| Project documents | Product description, brand guidelines, draft product requirements, proposed user-profile questionnaire and this live status tracker are available in `docs/`. |
| Repository setup | Canonical RSD structure is present and pushed to `https://github.com/chris-proffyn/unspent`. Owner-authorised scaffolding uses npm workspaces, Expo for iOS/Android, Next.js for web, shared `ui`/`data`/`utils` packages, Jest, lint, typecheck and GitHub Actions. Local quality checks and remote CI run `51097282878` passed. External Supabase and Netlify environments are not provisioned. |
| Feature development | **Blocked pending approval of the product requirements baseline and scope-specific decisions.** |
| Payment integration | **Blocked pending payment feasibility and authorisation/safety discovery.** Intra-bank transfers remain a required V1 differentiator. |
| Permitted work | Documentation, product clarification, feasibility research and remaining authorised bootstrap/environment setup only. |
| Next decision | Product owner to approve/refine the requirements. External development environments remain unprovisioned by owner instruction. |

### State control rules

- Feature implementation must not begin merely because requirements and tracker files now exist. The requirements baseline must be approved and applicable domain decisions resolved before implementation.
- Report missing or conflicting documents and unresolved requirements; do not invent decisions.
- Work through approved tasks one at a time, with the RSD understand, summarise, plan, execute/test and document sequence.
- All project-specific documents use the `unspent_` prefix and live in `docs/`. Read all existing project-specific Markdown at session start.
- V1 includes aggregated intra-bank transfers for Plus users between existing user-owned accounts. No custody of customer funds.
- The proposed delivery sequence below is not an authorisation to begin coding.
- Mark work complete only when the required artefact, review, finished implementation and/or verification evidence exists. Do not infer completion from a plan or a folder name.
- Cursor or other coding agents may propose progress updates; update this live tracker directly when explicitly authorised.

## 2. Product decisions and known constraints

### Confirmed inputs

- Unspent: iOS and Android mobile application for recognising and recording avoided spending/lower-cost alternatives.
- Tagline: Didn't spend it, See it, Save it.
- Visual catalogue; default pricing informed by Open Food Facts and Open Prices; user price adjustments and favourites.
- Recurring savings opportunities with user confirmation; real-time daily, weekly, monthly and lifetime dashboard.
- Personal pots/goals and allocation of recorded unspent amounts.
- Encouragement, unspending examples and product direction for insights/challenges.
- Plus at £1.99/month; intra-bank aggregated transfers in V1, between accounts the user already owns. Unspent never holds funds.
- Logo direction: classic U-shaped pocket with two coins; agreed brand palette: Jade, Lime, Forest and Off-white. Final artwork, wordmark typography and personality/tone remain proposed or pending.
- RSD architecture, design, data, testing, governance and development baseline; configurable project choices and exceptions require authorisation.
- Owner-authorised application stack for bootstrap: Expo for iOS/Android, Next.js for web, npm workspaces.

### Not yet confirmed

- Detailed V1 product baseline, feature-level acceptance criteria and release thresholds.
- Launch geography/eligibility, detailed free/paid tier entitlements and commercial/billing model.
- Pricing-data feasibility, catalogue/licensing and detailed event, recurrence, dashboard, goal and allocation semantics.
- Bank/provider integration and supported-account coverage; consent model, aggregation cadence, eligibility, failure, cost and reconciliation rules.
- Final brand assets/personality, technical/domain design, delivery task breakdown and actual implementation status.

For full decision detail, use the decision register in the product requirements document (US-D01–US-D12).

## 3. Documentation and project bootstrap

- [x] Product concept, mission and tagline captured in `unspent_PRODUCT_DESCRIPTION.md`.
- [x] Agreed logo concept and palette and proposed brand voice captured in `unspent_BRAND_GUIDELINES.md`.
- [x] Project-specific filename convention established.
- [x] RSD documentation archive adapted to reference all Unspent-specific documentation, with root `.cursorrules` and `AGENTS.md`.
- [x] Product owner reports extracting the documentation bundle into the project root.
- [x] Initial draft `unspent_PRODUCT_REQUIREMENTS.md` created.
- [x] Initial live `unspent_PROJECT_STATUS_TRACKER.md` created.
- [x] Proposed `unspent_USER_PROFILE_QUESTIONNAIRE.md` is present for review. It is not an approved V1 requirement.
- [x] Confirm latest standalone project documents are placed in the repository's `docs/` directory.
- [x] Verify root agent rules and canonical RSD directory structure in actual repository, including `apps/`, `packages/`, `supabase/` as applicable to authorised bootstrap.
- [ ] Verify repository state, version control, development tooling, environments and CI setup before marking bootstrap complete. Local tooling, GitHub version control and remote CI are verified. Supabase/Netlify environments are not provisioned.
- [ ] Review, refine and approve the V1 product requirements; resolve or explicitly defer each relevant decision.
- [ ] Confirm brand personality and finalise brand assets in time for approved implementation/UI work.
- [ ] Author relevant feature/domain specifications and obtain approval before development of each capability.

## 4. Proposed delivery sequence and execution tracking

This is a high-level, capability-based work breakdown; it is not an implementation task map, estimate or approved commitment to dates. Break down approved capabilities into numbered domain summaries, implementation task documents and test plans when authorised.

### 4.1 Product discovery and feasibility (current phase)

- [ ] Review and approve product requirements v0.1 or an updated version.
- [ ] Confirm launch assumptions, target user, V1 tier entitlements and key business rules (US-D01, US-D02).
- [ ] Resolve item/pricing data feasibility, licence/attribution, catalogue approach and fallback (US-D03).
- [ ] Resolve amount, recurrence, period and pot/allocation semantics (US-D04–US-D07).
- [ ] Confirm V1 insights/challenges and final brand/user-facing assets (US-D08).
- [ ] Start early payment feasibility discovery for the V1 USP (US-D09, US-D10):
  - [ ] Assess supported intra-bank transfers between the user's existing accounts.
  - [ ] Verify payment initiation/authorisation, eligible banks/accounts and automation/aggregation capabilities.
  - [ ] Assess provider terms, costs, subscription economics and operational/security/regulatory dependencies.
  - [ ] Define transfer state model, duplicate prevention, reconciliation, retry/uncertain outcome and no-custody safeguards.
  - [ ] Validate the proposed workflow in a suitable provider sandbox where available and authorised.
  - [ ] Approve feasibility outcome and chosen V1 implementation approach, or obtain an explicit product decision if blocked.
- [ ] Approve authentication/privacy/security decisions and release criteria (US-D11, US-D12).

### 4.2 Authorised repository/bootstrap and foundations

- [ ] Confirm whether project bootstrap is complete or authorise completion under the RSD bootstrap guide. Scaffolding is in place; environments remain outstanding.
- [x] Set up/verify the RSD shared web/mobile, UI, data and utility structure and approved backend tooling. Shared packages and app shells exist; live Supabase projects are not provisioned.
- [ ] Verify development/testing environments, version control and CI gates. Local lint, Jest, typecheck and web build passed. Remote CI passed on `main`. Hosted environments are not yet provisioned.
- [ ] Define approved shared brand-token mapping, accessibility approach and reusable interface components.
- [ ] Specify and approve authentication, permissions and account lifecycle (US-F01–02).
- [ ] Implement and verify the authorised foundational capabilities.

### 4.3 Core unspent tracking

- [ ] Specify and approve item catalogue, pricing integration, manual adjustment and favourites (US-F10–14).
- [ ] Specify and approve event and exact-amount recording/history/correction rules (US-F20–22).
- [ ] Create domain summaries, implementation tasks and test plans.
- [ ] Implement and verify visual item discovery and default price behaviour.
- [ ] Implement and verify user adjustments, favourites and confirmed unspent events.
- [ ] Verify source fallback, privacy, accessibility, duplicate handling and calculation accuracy.

### 4.4 Recurring opportunities and dashboards

- [ ] Specify and approve recurrence, prompts/confirmation and notification settings (US-F30–32).
- [ ] Specify and approve dashboard periods, aggregation and state visibility (US-F40–42).
- [ ] Implement and verify approved recurrence/confirmation flows.
- [ ] Implement and verify daily, weekly, monthly and lifetime dashboard totals.
- [ ] Test missed/declined confirmations, duplicate submissions, time boundaries, correction and error scenarios.

### 4.5 Pots, allocations and engagement

- [ ] Specify and approve virtual pot/goal structure, split/rounding rules and allocation lifecycle (US-F50–52).
- [ ] Specify and approve positive reinforcement, examples, insights and challenges (US-F60–61).
- [ ] Implement and verify approved goal/allocations and engagement features.
- [ ] Ensure recorded, allocated and bank-transferred values remain distinct.

### 4.6 Plus and intra-bank transfers (required in V1)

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
- [ ] Complete agreed unit, integration, provider sandbox, regression and manual test plans.
- [ ] Verify target-platform mobile flows, accessibility and error states.
- [ ] Verify privacy/security and production readiness gates, including subscription/payment controls.
- [ ] Confirm the paid V1 differentiator is delivered; do not release a definition of V1 with transfers omitted without owner approval.
- [ ] Confirm required brand artwork and copy; validate actual design tokens and accessibility.
- [ ] Complete release acceptance review, documentation and operational/support readiness.
- [ ] Obtain product-owner authorisation for launch.

## 5. Risks, dependencies and blockers

| ID | Risk or dependency | Status | Next action |
|---|---|---|---|
| US-R01 | Detailed requirements are a draft, so feature scope and acceptance criteria are not approved. | Blocking feature work | Product owner review and baseline approval. |
| US-R02 | V1 intra-bank aggregated transfer feasibility and permitted automation are not established. | V1 critical | Evaluate providers, supported accounts, authorisation and sandbox results; decide approach. |
| US-R03 | Transaction costs, bank/provider coverage and Plus economics are unverified. | Open | Assess commercial/operational feasibility against £1.99/month model. |
| US-R04 | Public pricing/item sources may be incomplete for local or non-food categories; usage/rights need validation. | Open | Catalogue/pricing source discovery and fallback design. |
| US-R05 | Recording, allocation, transfer eligibility and real transfer state could be confused or double-counted without domain rules. | Open | Approve exact monetary semantics and ledger/state models; test consistency. |
| US-R06 | External Supabase and Netlify environments are not provisioned. Local scaffolding, GitHub remote and CI are in place. | Open | Provision development Supabase/Netlify when authorised. |
| US-R07 | Brand concept/palette approved, but final logo assets, font and personality not yet finalised. | Open | Confirm brand decisions and approve production artwork. |
| US-R08 | Privacy, security, payment/regulatory and production readiness obligations are not yet verified. | Blocking live payments | Complete dedicated discovery and appropriate review; document decisions. |

## 6. Next actions

1. Review the draft product requirements with the product owner and resolve immediate V1 decisions.
2. Begin explicitly authorised payment feasibility discovery early, because intra-bank transfers are the V1 USP and affect the commercial model.
3. Provision development Supabase and Netlify environments only when authorised.
4. Create and approve the first required domain specification, summary, implementation tasks and test plan only when the project state permits it.

## 7. Update protocol

At each new session, read this tracker and all current project-specific documentation. Report the phase, current permitted work, blocker and next authorised task. At completion, propose a precise update including changed task checkboxes, implemented behaviour, verification evidence and new risks/decisions.

A task is not complete until its required approval, implementation and test/verification evidence (as applicable) exist. Keep only one live status tracker for Unspent. Do not turn a proposal, intended plan or unverified repository claim into a completed item.

## 8. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Initial tracker created. Recorded confirmed documentation progress and reported archive extraction; identified remaining approval/feasibility gates and proposed capability sequence. No coding, provider feasibility or bootstrap verification claimed. |
| 0.2 | 22 December 2026 | Recorded authorised repository scaffolding: canonical structure, Expo/Next.js app shells, shared packages, local lint/Jest/typecheck/web build, and CI workflow. Noted the proposed user-profile questionnaire as unapproved. Requirements remain draft. External environments not provisioned. Feature development remains blocked. |
| 0.3 | 22 December 2026 | Recorded GitHub remote `chris-proffyn/unspent` and successful CI run on `main`. Bootstrap remains incomplete until development environments are provisioned. Feature development remains blocked. |
