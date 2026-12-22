# Unspent Catalogue and Pricing Domain Summary

**Version:** 0.22  
**Date:** 22 December 2026  
**Status:** Summary of the implemented source-led [unspent_CATALOGUE_DOMAIN.md](unspent_CATALOGUE_DOMAIN.md). On 22 December 2026 the catalogue direction changed to an Unspent-owned catalogue. This summary describes the implemented source-led behaviour. The Unspent-owned catalogue is now implemented. Coding was authorised on 22 December 2026. Open Food Facts and Open Prices are approved V1 data sources. The owner accepted their published reuse terms, including attribution. Custom items are confirmed. The catalogue uses the approved questionnaire categories as its first grouping. When several usable UK prices exist, the default is the most recent UK price. If an item has only non-UK prices, Unspent asks the user to enter a price. If the most recent UK price is more than 12 months old, Unspent still uses it as the default. If Open Food Facts and Open Prices do not cover a catalogue item, Unspent asks the user to enter a price. A user-adjusted price is stored in a Supabase table against the user's profile, becomes that user's standing price for the item, and overrides Open Prices data. Unspent never updates Open Prices data. V1 reads Open Prices using public access, with no Open Prices credentials in the mobile or web apps. UK source coverage is verified during catalogue implementation. The requirements section 5.2 acceptance criteria are confirmed, with the stale-price line aligned to the recorded 12-month default rule. The section 6 implementation details are accepted. On 22 December 2026 the owner decided that supermarket grocery products are unsuitable for Coffee or drinks on the go, Lunch on the go, and Takeaways or meals out. Those categories show the category itself and ask the user to enter a price.

## 1. What is to be built

The source-led catalogue was implemented first. On 22 December 2026 the target catalogue changed to an Unspent-owned catalogue. Catalogue coding was authorised and the Unspent-owned catalogue is implemented. This summary remains the source-led record. Do not extend the source-led catalogue.

The implemented capability covers:

- A labelled visual catalogue of everyday items and activities, grouped by the approved questionnaire categories.
- Default prices informed by Open Food Facts and Open Prices where applicable and available.
- User adjustment of a default price.
- Manual price entry when a source price is missing or unsuitable.
- Category icons where a usable source image is not available.
- Saving, finding and removing favourite items.
- Adding a custom item when no suitable catalogue entry is available.
- Isolation of each user's favourites, price adjustments and custom items.

It does not cover recording unspent events, the questionnaire screens, recurrence, dashboard, pots, encouragement, Plus or bank transfers.

## 2. Sources and constraints

- Approved requirements: `US-F10` to `US-F14`, `US-C02` to `US-C04`, `US-D01`, `US-D03`, sections 4.1, 5.2 and 7.
- Product description: Unspent never holds customer funds. V1 does not move money.
- Brand guidelines: approved name, tagline, palette and logo artwork. Personality and application UI typography remain proposed.
- Questionnaire: approved categories are the first catalogue grouping; questionnaire implementation is separate.
- Authentication domain: signed-in private workspace; UI must not call Supabase directly.
- RSD: RLS, migrations, no service-role keys in clients, Jest tests, mobile-first UX.
- Tracker: later capability coding remains blocked until this specification is approved and coding is authorised.

## 3. Task-level behaviour

1. A signed-in user can browse a visual catalogue with text labels, grouped by the approved questionnaire categories. Coffee or drinks on the go, Lunch on the go, and Takeaways or meals out show the category itself and ask the user to enter a price, because supermarket grocery products are unsuitable for those categories.
2. Browsing or favouriting an item does not record an unspent amount.
3. A usable default price is shown as a default or estimate, in GBP. When several usable UK prices exist, the default is the most recent UK price. If that price is more than 12 months old, Unspent still uses it as the default.
4. The user can adjust a default price or enter a price when none is reliable. If an item has only non-UK prices, or if Open Food Facts and Open Prices do not cover the item, Unspent asks the user to enter a price. A user-adjusted price is stored in a Supabase table against the user's profile, becomes that user's standing price for the item, and overrides Open Prices data. Unspent never updates Open Prices data.
5. The product does not invent a source price or present a missing price as accurate.
6. The user can save, find and remove favourites.
7. The user can add a custom item with a label and price when the catalogue does not have what they need.
8. One user cannot read or change another user's favourites, price adjustments or custom items.
9. Source failures are visible and do not block manual price entry.
10. All Supabase and external catalogue access goes through `packages/data`.
11. Catalogue screens show the required Open Food Facts and Open Prices attribution.

## 4. Accepted implementation details

- Prefer a permitted source image; otherwise use a category icon.
- Treat Open Prices values as observations, not guaranteed local prices.
- Store money as integer pence.
- Keep user favourites and price adjustments separate from shared catalogue reference data.

## 5. Blockers

The source-led catalogue implementation is complete. The pricing catalogue specification is approved. Catalogue coding was authorised on 22 December 2026. The Unspent-owned catalogue is implemented. A user-adjusted price remains that user's standing price. Existing source-led favourites and standing prices were cleared at migration.

## 6. Out of scope

- Recording, history and corrections.
- Questionnaire screens.
- Recurrence, dashboard, pots and encouragement.
- V2 Plus and intra-bank transfers.
- Admin portal.
- Consumer web expansion.
- Extending the source-led catalogue.
- Migrating to the Unspent-owned catalogue until that work is specified, approved and authorised.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.20 | 22 December 2026 | Recorded that the implemented source-led catalogue is superseded as the target by the Unspent-owned catalogue direction. Migration is not authorised. |
| 0.21 | 22 December 2026 | Recorded owner approval of the pricing catalogue specification. Catalogue coding is not authorised. |
| 0.22 | 22 December 2026 | Recorded that catalogue coding was authorised and the Unspent-owned catalogue is implemented. |
