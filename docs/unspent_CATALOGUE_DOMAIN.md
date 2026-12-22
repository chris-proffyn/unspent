# Unspent Catalogue and Pricing Domain

**Version:** 0.22  
**Date:** 22 December 2026  
**Status:** Approved and implemented for the source-led catalogue. On 22 December 2026 the product owner approved the Unspent pricing catalogue specification. This document describes the implemented source-led behaviour. The replacement specification is [unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md](unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md). Do not extend the source-led catalogue. Catalogue coding for the Unspent catalogue was authorised on 22 December 2026. The Unspent-owned catalogue is implemented. Source-led catalogue coding was authorised on 22 December 2026. Open Food Facts and Open Prices are approved V1 data sources. The owner accepted their published reuse terms, including attribution. Custom items are confirmed. The catalogue uses the approved questionnaire categories as its first grouping. When several usable UK prices exist, the default is the most recent UK price. If an item has only non-UK prices, Unspent asks the user to enter a price. If the most recent UK price is more than 12 months old, Unspent still uses it as the default. If Open Food Facts and Open Prices do not cover a catalogue item, Unspent asks the user to enter a price. A user-adjusted price is stored in a Supabase table against the user's profile, becomes that user's standing price for the item, and overrides Open Prices data. Unspent never updates Open Prices data. V1 reads Open Prices using public access, with no Open Prices credentials in the mobile or web apps. UK source coverage is verified during catalogue implementation. The requirements section 5.2 acceptance criteria are confirmed, with the stale-price line aligned to the recorded 12-month default rule. The section 6 implementation details are accepted. On 22 December 2026 the owner decided that supermarket grocery products are unsuitable for Coffee or drinks on the go, Lunch on the go, and Takeaways or meals out. Those categories show the category itself and ask the user to enter a price.

## 1. Purpose

This document specifies the implemented Unspent catalogue domain: visual item catalogue, default prices, user price adjustments, favourites and custom items for `US-F10` to `US-F14`.

On 22 December 2026 the product owner approved [unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md](unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md) and authorised catalogue coding. The Unspent-owned catalogue is now implemented. This domain document remains the record of the earlier source-led catalogue. The current runtime catalogue is the published Unspent catalogue in Supabase.

It records confirmed product inputs, RSD engineering constraints, proposed details and open decisions. Proposed details and open decisions must not be treated as approved implementation rules.

## 2. Sources

Read with:

- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md): approved V1 baseline, sections 3, 4.1, 5.2, 7 and 9.
- [unspent_PRODUCT_DESCRIPTION.md](unspent_PRODUCT_DESCRIPTION.md): product intent and no-custody constraint.
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md): approved identity and copy constraints. Personality and application UI typography remain proposed.
- [unspent_USER_PROFILE_QUESTIONNAIRE.md](unspent_USER_PROFILE_QUESTIONNAIRE.md): approved questionnaire categories and price-confirmation wording. The questionnaire itself is a later domain.
- [unspent_AUTHENTICATION_DOMAIN.md](unspent_AUTHENTICATION_DOMAIN.md): authenticated private workspace and data-access rules.
- [unspent_PROJECT_STATUS_TRACKER.md](unspent_PROJECT_STATUS_TRACKER.md): current permitted work.
- [unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md](unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md): draft Unspent-owned catalogue direction. Detailed workflows remain proposed.
- Root `.cursorrules`, `AGENTS.md`, and the RSD architecture, UX, data, testing and development guides.

## 3. Scope

### 3.1 In scope for this domain

- A visual catalogue of everyday items and activities suitable for later recording of unspent amounts (`US-F10`). This document records the implemented source-led catalogue. Current requirements describe an Unspent-owned catalogue.
- Default item and pricing information informed by Open Food Facts and Open Prices where applicable and available (`US-F11`). That is the implemented source-led rule. Current requirements describe Unspent-owned street and supermarket or alternative prices.
- User adjustment of a default price to reflect actual or local pricing (`US-F12`).
- Saving, finding and removing favourite items (`US-F13`).
- Adding a custom item when no suitable catalogue entry is available (`US-F14`).
- Clear labelling of suggested prices as defaults or estimates, not guaranteed local prices.
- Manual price entry when a source price is missing, stale or unsuitable.
- Category icons where a usable source image is not available, as recorded in `US-D03`.
- Mobile-first catalogue and favourites screens for iOS and Android. Web remains secondary.
- Data access through `packages/data`. UI code must not call Supabase or external catalogue APIs directly.

### 3.2 Out of scope

- Recording unspent events, history or corrections (`US-F20` to `US-F22`). Those belong to a later recording domain. `US-D04` duplicate, UI-handling and linked-event rules remain TBC.
- Questionnaire screens. Approved questionnaire categories may inform catalogue grouping, but questionnaire implementation is separate.
- Recurrence, dashboard, pots, encouragement, insights and challenges.
- Plus, bank-account connection and intra-bank transfers. Those are V2.
- Admin portal catalogue management, unless a later scope decision adds it.
- Production use of Open Food Facts or Open Prices before licensing, attribution and coverage are confirmed. UK source coverage is verified during catalogue implementation.

## 4. Confirmed inputs and constraints

| Source | Constraint |
|---|---|
| `US-F10` | Present a visual catalogue of everyday items and activities suitable for recording unspent amounts. The current requirements now describe an Unspent-owned catalogue independent of external coverage. This document records the implemented source-led catalogue. |
| `US-F11` | Implemented source-led rule: use Open Food Facts and Open Prices as sources of default item/pricing information where applicable and available. Current requirements: Unspent-owned street and supermarket or alternative prices, with Open Food Facts as optional enrichment and Open Prices as optional research. |
| `US-F12` | Allow the user to adjust a default price to reflect actual/local pricing. |
| `US-F13` | Allow saving, finding and removing favourite items. |
| `US-F14` | Support a manual/custom item or value where an appropriate catalogue entry/price is unavailable. Confirmed by the owner on 22 December 2026. |
| `US-C02` / `US-C03` / `US-C04` | Visual item selection, user price adjustments and favourites are confirmed V1 inputs. Current `US-C03` records Unspent-owned catalogue prices, with Open Food Facts as optional enrichment and Open Prices as optional research. This document records the implemented source-led catalogue. |
| `US-D01` | UK, GBP, 18+. A UK bank account holder is not required. |
| `US-D03` | Implemented source-led decision: research based on open food data; use images where available; create category icons where images are not available; retrieve prices from the open pricing database; allow manual price update/override. On 22 December 2026 the owner accepted the published Open Food Facts and Open Prices reuse terms, including attribution. Current `US-D03` records the Unspent-owned catalogue direction. Detailed sourcing, review, personalisation, licensing, operations and migration rules remain open. |
| `US-D11` | V1 processors are Supabase and Resend. On 22 December 2026 the owner approved Open Food Facts and Open Prices as V1 data sources. |
| Requirements 4.1 | The user chooses a visual catalogue entry or their own item, then sees a default or previously personalised price. Recording the event is a later domain. |
| Requirements 5.2 | Suggested prices must not be presented as guaranteed local prices. Historical confirmed values must not change when a later catalogue price changes. The implemented source-led catalogue used a UK price more than 12 months old as the default. That source-led default is not the target catalogue. |
| Requirements 5.3 | Amounts use an exact monetary representation. Price provenance must be explainable when an event is later recorded. |
| Questionnaire Q2 | On 22 December 2026 the owner confirmed that the product catalogue uses the approved questionnaire categories as its first grouping: coffee or drinks on the go; snacks and treats; lunch on the go; takeaways or meals out; social drinks; travel or taxis; shopping; entertainment; subscriptions. “Something else” is handled by custom items. “Not sure yet” remains a questionnaire answer, not a catalogue category. |
| Questionnaire Q3 | Show a suitable default catalogue price when available. Never claim an unavailable price is accurate. |
| RSD data rules | UI must not call Supabase directly. RLS is required on user-facing tables. Service-role keys must never be used in client code. Schema changes must be migrations. |
| Brand | Use the approved name, tagline, palette and logo artwork. Catalogue imagery must remain recognisable and labelled. Do not use uncorrected tagline lockups. Do not shame purchases or encourage skipping essential items. |

## 5. Required behaviour

These behaviours follow confirmed requirements. Remaining implementation authorisation is recorded in section 7.

### 5.1 Catalogue discovery

1. A signed-in user can browse a visual catalogue of everyday items and activities.
2. Each catalogue entry has a text label. Imagery or a category icon supports recognition and is not the only identifier.
3. The catalogue is for identifying an item the user may later record. Browsing or favouriting an item does not record an unspent amount.
4. Catalogue content must not judge purchases or recommend foregoing essential food, healthcare or other necessary spending.
5. The first catalogue grouping uses the approved questionnaire categories listed in section 4.
6. Supermarket grocery products are unsuitable for Coffee or drinks on the go, Lunch on the go, and Takeaways or meals out. Those categories show the category itself and ask the user to enter a price.

### 5.2 Default prices

1. Where a usable default price is available, Unspent can show it as a default or estimate.
2. Default prices are informed by Open Food Facts and Open Prices where applicable and available.
3. Launch currency is GBP.
4. When more than one usable UK price exists, the default is the most recent UK price.
5. If an item has only non-UK prices, Unspent shows no default and asks the user to enter a price.
6. If the most recent UK price is more than 12 months old, Unspent still uses it as the default.
7. If Open Food Facts and Open Prices do not cover a catalogue item, Unspent shows no default and asks the user to enter a price.
8. The user can adjust a displayed default price.
9. If a user adjusts a catalogue item's price, that adjusted price is stored in a Supabase table against the user's profile, becomes the standing price shown the next time they choose the same item, and overrides Open Prices data for that user.
10. Unspent never updates Open Prices data.
11. V1 reads Open Prices using public access. No Open Prices credentials are placed in the mobile or web apps.
12. If no reliable price is available, the user can enter a price. The product must not invent or imply an accurate source price.
13. A later change to a catalogue default must not rewrite a price the user has already confirmed for historical use.

### 5.3 Favourites

1. A signed-in user can save an item as a favourite.
2. The user can find saved favourites through a quick-access path.
3. The user can remove a favourite.
4. Favourites belong to the authenticated user and are isolated by RLS.

### 5.4 Custom items

1. A signed-in user can add a custom item when the catalogue does not have what they need.
2. A custom item has a user-entered label.
3. The user can enter a price for a custom item.
4. Custom items belong to the authenticated user and are isolated by RLS.
5. Adding a custom item does not record an unspent amount.

### 5.5 Failures and provenance

1. Missing, stale or failed source data must be visible. A UK price more than 12 months old is still used as the default. The user must still be able to adjust that price or enter a price when no reliable default is available.
2. Failures must not be silent.
3. When a price is later used to record an event, the recording domain must be able to explain whether the value came from a source default, a user adjustment or manual entry.

## 6. Implementation details

These details were accepted by the owner on 22 December 2026.

- Add source-backed items under the confirmed catalogue categories where data exists.
- Prefer an Open Food Facts product image when one is available. Otherwise show a category icon created for Unspent. Show the required source attribution.
- Treat Open Prices values as crowd-sourced observations, not guaranteed local shelf prices.
- Store money as integer minor units, such as pence.
- Keep user favourites and user price adjustments in the authenticated workspace, separate from shared catalogue reference data.
- Fetch or refresh Open Food Facts and Open Prices data through `packages/data`, with a descriptive User-Agent.
- Cache source responses only after retention rules are confirmed.
- Keep the current web placeholder as a secondary surface.

## 7. Remaining open items

The source-led catalogue implementation is complete. Catalogue coding was authorised on 22 December 2026, including creation of the user price-override table.

On 22 December 2026 the pricing catalogue specification was approved. Catalogue coding was authorised on 22 December 2026. The Unspent-owned catalogue is implemented. Do not extend the source-led catalogue.

A user-adjusted price remains that user's standing price. Existing source-led favourites and standing prices are cleared when the Unspent catalogue migration is authorised.

`US-D04` recording rules stay with the later recording domain and must not be invented here.

## 8. Data and security

Approved data concepts. Schema changes still go through migrations after coding is authorised:

- Shared catalogue reference data, if stored, is not user-owned.
- User favourites, user price adjustments and custom items are user-owned, keyed to `auth.uid()`, with UUID keys and `created_at` / `updated_at`.
- RLS default is deny, then allow the owner.
- Allowed and denied access paths must both be tested.
- Schema changes go through `supabase/migrations`.
- V1 reads Open Prices using public access. No Open Prices credentials are placed in the mobile or web apps.
- External API credentials, if any, stay off the client.
- Logs must not include secrets.

## 9. User-facing constraints

- Mobile-first, portrait-first.
- UK English.
- Recognisable imagery plus text labels.
- Suggested prices labelled as defaults or estimates.
- Clear errors that say what happened and what the user can do next.
- Do not imply that Unspent holds money.
- Do not present a missing price as zero unless the user enters zero.
- Favourites and catalogue browsing must work without requiring a bank account.
- Show attribution for Open Food Facts and Open Prices data and images, in line with the accepted reuse terms.

## 10. Acceptance for implementation

Implementation may begin only when:

1. The product owner approves this specification, including the proposed details they accept.
2. Blocking open items in section 7 are resolved or explicitly deferred with a safe interim rule.
3. The companion summary and implementation tasks remain consistent with the approved specification.
4. The owner authorises coding for this domain.
5. The tracker records that authorisation.

Coding was authorised on 22 December 2026. Later recording features remain out of scope.

## 11. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft catalogue and pricing specification created for review. Live authentication email checks paused because of a Supabase rate limit. |
| 0.2 | 22 December 2026 | Recorded owner approval of Open Food Facts and Open Prices as V1 data sources. Licensing, attribution and coverage remain open. |
| 0.3 | 22 December 2026 | Recorded owner acceptance of the published Open Food Facts and Open Prices reuse terms, including attribution. Coverage and default-price derivation remain open. |
| 0.4 | 22 December 2026 | Confirmed `US-F14`: users can add a custom item when no suitable catalogue entry is available. |
| 0.5 | 22 December 2026 | Confirmed that the catalogue uses the approved questionnaire categories as its first grouping. |
| 0.6 | 22 December 2026 | Confirmed that when several usable UK prices exist, the default is the most recent UK price. |
| 0.7 | 22 December 2026 | Confirmed that if an item has only non-UK prices, Unspent asks the user to enter a price. |
| 0.8 | 22 December 2026 | Confirmed that if the most recent UK price is more than 12 months old, Unspent still uses it as the default. |
| 0.9 | 22 December 2026 | Confirmed that if Open Food Facts and Open Prices do not cover a catalogue item, Unspent asks the user to enter a price. |
| 0.10 | 22 December 2026 | Confirmed that a user-adjusted price becomes that user's standing price for the item. |
| 0.11 | 22 December 2026 | Confirmed that a user-updated price is stored against the user's profile and overrides Open Prices data. Unspent never updates Open Prices data. |
| 0.12 | 22 December 2026 | Confirmed that user price overrides are stored in a Supabase table against the user's profile. Table creation waits for specification approval and coding authorisation. |
| 0.13 | 22 December 2026 | Confirmed that V1 reads Open Prices using public access, with no Open Prices credentials in the mobile or web apps. |
| 0.14 | 22 December 2026 | Confirmed that UK source coverage is verified during catalogue implementation and does not block approval of this specification. |
| 0.15 | 22 December 2026 | Confirmed the requirements section 5.2 acceptance criteria, with the stale-price line aligned to the recorded 12-month default rule. |
| 0.16 | 22 December 2026 | Accepted the section 6 catalogue implementation details. |
| 0.17 | 22 December 2026 | Product owner approved the catalogue and pricing domain specification. Coding is not authorised. |
| 0.18 | 22 December 2026 | Recorded owner authorisation to begin catalogue coding, including creation of the user price-override table. |
| 0.19 | 22 December 2026 | Recorded that supermarket grocery products are unsuitable for Coffee or drinks on the go, Lunch on the go, and Takeaways or meals out. Those categories show the category itself and ask the user to enter a price. |
| 0.20 | 22 December 2026 | Recorded that the implemented source-led catalogue is superseded as the target by the Unspent-owned catalogue direction. Migration is not authorised. |
| 0.21 | 22 December 2026 | Recorded owner approval of the pricing catalogue specification. Catalogue coding is not authorised. |
| 0.22 | 22 December 2026 | Recorded that catalogue coding was authorised and the Unspent-owned catalogue is implemented. This document remains the source-led record. |
