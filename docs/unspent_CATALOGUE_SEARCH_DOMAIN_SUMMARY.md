# Unspent Catalogue Search Domain Summary

**Version:** 0.4  
**Date:** 22 December 2026  
**Status:** Summary of the approved [unspent_CATALOGUE_SEARCH_DOMAIN.md](unspent_CATALOGUE_SEARCH_DOMAIN.md). The section 6 implementation details are accepted. Search coding was authorised and catalogue search is implemented. Alias matching waits until alias values are supplied.

## 1. What is to be built

Build live catalogue search of the Unspent catalogue (`US-F15`).

This capability covers:

- Showing matching Unspent catalogue items when a user starts typing an item name.
- Matching names, aliases and category metadata, once those rules and alias values are confirmed.
- Keeping search independent of a live Open Food Facts query.
- Using stable Unspent item identities.
- Returning common items even when an image or price observation is missing.

It does not cover recording, questionnaire screens, recurrence, dashboard, pots, encouragement, Plus or bank transfers.

## 2. Sources and constraints

- Approved requirements: `US-F15`, sections 5.2 and 7, including `US-N07` and `US-N08`.
- Pricing catalogue specification: search uses the Unspent catalogue, including names, aliases and category metadata. `US-PC-08` and `US-PC-09` apply.
- Product description: Unspent never holds customer funds. V1 does not move money.
- Brand guidelines: approved name, tagline, palette and logo artwork. Personality and application UI typography remain proposed.
- Authentication domain: signed-in private workspace; UI must not call Supabase directly.
- Published catalogue: runtime source of truth. Current rows store display name, subcategory and category key. They do not store aliases.
- Seed workbook: 185 entries. No alias column.
- RSD: RLS, migrations, no service-role keys in clients, Jest tests, mobile-first UX.
- Tracker: search coding was authorised on 22 December 2026. Catalogue search is implemented. Alias matching remains deferred.

## 3. Task-level behaviour

1. A signed-in user can search the Unspent catalogue.
2. When the user starts typing an item name, Unspent displays matching items from the Unspent catalogue.
3. Search does not use a live Open Food Facts query as the primary catalogue search.
4. Search results use stable Unspent item identities.
5. A common item remains searchable when it has no image or price observation.
6. Selecting a result does not record an unspent amount.
7. Category browsing, favourites and custom items remain available.
8. All Supabase access goes through `packages/data`.
9. Alias matching waits until alias values are supplied. Cursor must not invent aliases.
10. Search uses substring matching. Search ignores case, spaces and punctuation. Matches appear after 3 characters.
11. Search uses category label, subcategory and category key, and includes the user's custom items.
12. Matching results are ordered alphabetically.
13. Before typing, show nothing. After clearing the field, show `enter search string`. When nothing matches, show `no matches`.

## 4. Implementation details

These details were accepted by the product owner on 22 December 2026:

- Add a search field to the existing catalogue screen.
- Search published Unspent catalogue rows through `packages/data`.
- Mobile-first search using approved brand colours and logo artwork.

## 5. Blockers

Search coding was authorised on 22 December 2026. Catalogue search is implemented. Alias matching waits until alias values are supplied.

## 6. Out of scope

- Live Open Food Facts search-as-you-type.
- Open Food Facts imagery matching.
- Open Prices fetches in the user journey.
- Recording from search.
- V2 Plus and intra-bank transfers.
- Admin portal.
- Consumer web expansion.

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft catalogue search domain summary created for review. Search coding is not authorised. |
| 0.2 | 22 December 2026 | Recorded owner search answers except the match rule. Search coding is not authorised. |
| 0.3 | 22 December 2026 | Recorded substring matching, specification approval and search coding authorisation. |
| 0.4 | 22 December 2026 | Recorded completed catalogue search implementation. Alias matching remains deferred. |
