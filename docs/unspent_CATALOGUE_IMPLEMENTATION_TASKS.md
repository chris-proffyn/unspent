# Unspent Catalogue and Pricing Implementation Tasks

**Version:** 0.22  
**Date:** 22 December 2026  
**Status:** Plan for the implemented source-led catalogue domain. Coding was authorised on 22 December 2026 and that implementation is complete. On 22 December 2026 the catalogue direction changed to an Unspent-owned catalogue. Do not extend this source-led plan. The Unspent-owned catalogue is implemented separately. Open Food Facts and Open Prices are approved V1 data sources. The owner accepted their published reuse terms, including attribution. Custom items are confirmed. The catalogue uses the approved questionnaire categories as its first grouping. When several usable UK prices exist, the default is the most recent UK price. If an item has only non-UK prices, Unspent asks the user to enter a price. If the most recent UK price is more than 12 months old, Unspent still uses it as the default. If Open Food Facts and Open Prices do not cover a catalogue item, Unspent asks the user to enter a price. A user-adjusted price is stored in a Supabase table against the user's profile, becomes that user's standing price for the item, and overrides Open Prices data. Unspent never updates Open Prices data. V1 reads Open Prices using public access, with no Open Prices credentials in the mobile or web apps. UK source coverage is verified during catalogue implementation. The requirements section 5.2 acceptance criteria are confirmed, with the stale-price line aligned to the recorded 12-month default rule. The section 6 implementation details are accepted. On 22 December 2026 the owner decided that supermarket grocery products are unsuitable for Coffee or drinks on the go, Lunch on the go, and Takeaways or meals out. Those categories show the category itself and ask the user to enter a price.

## 1. Sources

- [unspent_CATALOGUE_DOMAIN.md](unspent_CATALOGUE_DOMAIN.md)
- [unspent_CATALOGUE_DOMAIN_SUMMARY.md](unspent_CATALOGUE_DOMAIN_SUMMARY.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-F10`–`US-F14`, `US-D01`, `US-D03`
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md)
- [unspent_USER_PROFILE_QUESTIONNAIRE.md](unspent_USER_PROFILE_QUESTIONNAIRE.md)
- [unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md](unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md)
- RSD architecture, data modelling, UX, testing and development guides

## 2. Preconditions

- [x] Product owner approves the catalogue domain specification.
- [x] Blocking open items in the domain specification are resolved or explicitly deferred with a safe interim rule.
- [x] Open Food Facts and Open Prices are approved as V1 data sources.
- [x] The published Open Food Facts and Open Prices reuse terms, including attribution, are accepted.
- [x] Custom items are confirmed (`US-F14`).
- [x] The catalogue uses the approved questionnaire categories as its first grouping.
- [x] When several usable UK prices exist, the default is the most recent UK price.
- [x] If an item has only non-UK prices, Unspent asks the user to enter a price.
- [x] If the most recent UK price is more than 12 months old, Unspent still uses it as the default.
- [x] If Open Food Facts and Open Prices do not cover a catalogue item, Unspent asks the user to enter a price.
- [x] A user-adjusted price becomes that user's standing price for the item.
- [x] A user-updated price is stored against the user's profile and overrides Open Prices data.
- [x] Unspent never updates Open Prices data.
- [x] User price overrides are stored in a Supabase table against the user's profile.
- [x] V1 reads Open Prices using public access, with no Open Prices credentials in the mobile or web apps.
- [x] UK source coverage is verified during catalogue implementation and does not block approval of this specification.
- [x] The requirements section 5.2 acceptance criteria are confirmed, with the stale-price line aligned to the recorded 12-month default rule.
- [x] The section 6 catalogue implementation details are accepted.
- [x] Owner authorises implementation of this domain.

## 3. Implementation tasks

Do not start these tasks until section 2 is complete.

### 3.1 Data-access and sources

- [x] 3.1.1 Add catalogue, price and favourite operations to `packages/data`. Keep UI free of direct Supabase or external API calls.
- [x] 3.1.2 Read only approved public configuration. Keep any source credentials off the client.
- [x] 3.1.3 Fail clearly when catalogue or price data cannot be loaded.
- [x] 3.1.4 Record price provenance as source default, user adjustment or manual entry.

### 3.2 Schema and access control

- [x] 3.2.1 Add migrations for approved catalogue, favourite and user-price records.
- [x] 3.2.2 Enable RLS and owner-only policies for user-owned catalogue data.
- [x] 3.2.3 Document allowed and denied access paths.

### 3.3 Catalogue journeys

- [x] 3.3.1 Implement mobile catalogue browsing with text labels and imagery or category icons.
- [x] 3.3.2 Show default prices as estimates in GBP.
- [x] 3.3.3 Allow the user to adjust a default price or enter a price manually.
- [x] 3.3.4 Implement saving, finding and removing favourites.
- [x] 3.3.5 Implement adding a custom item with a label and price.
- [x] 3.3.6 Keep recording an unspent event out of this domain.

### 3.4 Interface and copy

- [x] 3.4.1 Build mobile-first catalogue and favourites screens from shared components.
- [x] 3.4.2 Use approved brand colours and logo artwork. Do not use uncorrected tagline lockups.
- [x] 3.4.3 Show clear, actionable errors for missing prices, source failure and unauthenticated access.
- [x] 3.4.4 Meet WCAG 2.1 AA targets, including labels, contrast and 44px tap targets.
- [x] 3.4.5 Show required Open Food Facts and Open Prices attribution.

### 3.5 Verification

- [x] 3.5.1 Add Jest tests for price provenance, missing-price handling and favourite helpers.
- [x] 3.5.2 Add tests for allowed and denied favourite or user-price access.
- [x] 3.5.3 Run lint, Jest, typecheck and web build.
- [x] 3.5.4 Manually check catalogue browsing, price adjustment, favourites and source-failure states.
- [x] 3.5.5 Verify UK source coverage of Open Food Facts and Open Prices during implementation.
- [x] 3.5.6 Record results and propose tracker updates.

## 4. Test plan

### 4.1 Unit tests

- A missing source price does not become an invented default.
- A user-adjusted price is distinguishable from a source default.
- Money helpers use integer minor units.
- Favourite helpers reject unauthenticated access.

### 4.2 Integration checks

- UI catalogue flows call `packages/data`, not Supabase or external APIs directly.
- A signed-in user can manage only their own favourites and price adjustments.
- Signed-out or other-user access is denied.

### 4.3 Manual testing

- Browse the catalogue on a mobile viewport.
- Open an item with a default price and adjust it.
- Enter a price when no default is available.
- Save, find and remove a favourite.
- Confirm catalogue use does not record an unspent amount.

### 4.4 Negative and edge cases

- Source API failure.
- Item with no image.
- Item with no price.
- Non-GBP or unusable source price, once derivation rules are approved.
- Empty favourites list.
- Attempt to favourite while signed out.

## 5. Verification record

Catalogue coding was authorised on 22 December 2026. Implementation is complete.

22 December 2026:

- Catalogue tables `user_price_overrides`, `favourites` and `custom_items` were created on the development Supabase project, with owner-only RLS.
- Jest covers price provenance, missing-price handling, source-load failure, signed-out catalogue rejection, default fetch binding and migration/RLS SQL. 53 data tests passed.
- On 22 December 2026 the owner decided that supermarket grocery products are unsuitable for Coffee or drinks on the go, Lunch on the go, and Takeaways or meals out. Those categories now show the category itself and ask the user to enter a price. Instant coffee and other grocery coffee products no longer appear in Coffee or drinks on the go. Snacks and treats and Social drinks still list source products. Jest then covered 56 data tests. Local lint, Jest, typecheck and web build passed. Manual Expo web checks confirmed the three categories show only the category item and ask for a price, including on a 390×844 viewport. Snacks and treats still listed source products.
- Local lint, Jest, typecheck and web build passed.
- Signed-out REST access to the catalogue tables returned HTTP 401. An authenticated owner could insert and read their own favourite, price override and custom item. Another authenticated user received no rows and could not insert as the owner.
- UK Open Prices coverage on 22 December 2026: coffee `en:coffees` 9; snacks `en:snacks` 343; lunch `en:sandwiches` 21; takeaways `en:meals` 89; social drinks `en:alcoholic-beverages` 7. Travel or taxis, shopping, entertainment and subscriptions have no source category and ask the user to enter a price. Open Food Facts returned a product name and image for barcode `00805476`.
- Manual mobile-viewport checks on Expo web: catalogue categories with labels and icons; coffee items with Open Food Facts images; default estimate £4.00; adjusted standing price £3.20; travel manual price £12.50; custom item; save, find and remove favourite; attribution; no unspent-event recording. Source failure was shown before a fetch-binding fix, then coffee prices loaded.
- Temporary development test users were removed afterwards. The development project then had 0 catalogue rows.
- Shared catalogue reference data is not stored. Source responses are not cached.
- Tracker updated to version 1.10: catalogue category mapping correction recorded. Later recording, questionnaire, recurrence, dashboard, pots and encouragement remain blocked.

## 6. Spec verification

After implementation, review the finished code against:

- [unspent_CATALOGUE_DOMAIN.md](unspent_CATALOGUE_DOMAIN.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) sections 5.2 and 7
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md) approved identity decisions
- RSD data-access, RLS, testing and accessibility constraints

Record any deviation. Do not invent remaining open rules.

## 7. Execution rule

Execute one task or sub-task at a time after approval. Do not start section 3 while section 2 remains incomplete.

The source-led implementation is complete. Do not extend this plan. The pricing catalogue specification is approved. Catalogue coding was authorised on 22 December 2026. The Unspent-owned catalogue is implemented.

## 8. Change history

| Version | Date | Change |
|---|---|---|
| 0.20 | 22 December 2026 | Recorded that the implemented source-led catalogue is superseded as the target by the Unspent-owned catalogue direction. Migration is not authorised. |
| 0.21 | 22 December 2026 | Recorded owner approval of the pricing catalogue specification. Catalogue coding is not authorised. |
| 0.22 | 22 December 2026 | Recorded that catalogue coding was authorised and the Unspent-owned catalogue is implemented. This source-led plan is not extended. |
