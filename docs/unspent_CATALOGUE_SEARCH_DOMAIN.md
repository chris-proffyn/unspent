# Unspent Catalogue Search Domain

**Version:** 0.4  
**Date:** 22 December 2026  
**Status:** Approved by the product owner on 22 December 2026. The section 6 implementation details are accepted. Search coding is authorised. Catalogue search is implemented. Confirmed search rules are recorded. Alias matching waits until alias values are supplied. Search uses substring matching, ignores case, spaces and punctuation, and starts after 3 characters.

## 1. Purpose

This document specifies live catalogue search (`US-F15`): when a user starts typing an item name, Unspent displays matching items from the Unspent catalogue, including names, aliases and category metadata.

It records confirmed product inputs, RSD engineering constraints, proposed details and open decisions. Proposed details and open decisions must not be treated as approved implementation rules.

## 2. Sources

Read with:

- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md): approved V1 baseline, `US-F15`, sections 5.2 and 7.
- [unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md](unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md): approved Unspent-owned catalogue specification, sections 3.2, 5.1, 8 and 11, including `US-PC-08` and `US-PC-09`.
- [unspent_PRODUCT_DESCRIPTION.md](unspent_PRODUCT_DESCRIPTION.md): product intent and no-custody constraint.
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md): approved identity and copy constraints. Personality and application UI typography remain proposed.
- [unspent_AUTHENTICATION_DOMAIN.md](unspent_AUTHENTICATION_DOMAIN.md): authenticated private workspace and data-access rules.
- [unspent_CATALOGUE_DOMAIN.md](unspent_CATALOGUE_DOMAIN.md) and [unspent_CATALOGUE_ACCESS_PATHS.md](unspent_CATALOGUE_ACCESS_PATHS.md): implemented catalogue browsing, favourites and custom items.
- [unspent_PROJECT_STATUS_TRACKER.md](unspent_PROJECT_STATUS_TRACKER.md): current permitted work.
- [unspent_UK_Price_Catalogue_v0.1.xlsx](unspent_UK_Price_Catalogue_v0.1.xlsx): initial 185-entry seed. The workbook has no alias column.
- Root `.cursorrules`, `AGENTS.md`, and the RSD architecture, UX, data, testing and development guides.

## 3. Scope

### 3.1 In scope for this domain, once approved

- Catalogue search of the published Unspent catalogue (`US-F15`).
- Showing matching items when a user starts typing an item name.
- Matching against item names, aliases and category metadata, once those fields and matching rules are confirmed.
- Returning common catalogue items even when an external product image or price observation is unavailable.
- Using stable Unspent item identities for search results.
- Keeping search independent of a live Open Food Facts query.
- Mobile-first search on the existing catalogue journey for iOS and Android. Web remains secondary.
- Data access through `packages/data`. UI code must not call Supabase or external catalogue APIs directly.

### 3.2 Out of scope

- Live Open Food Facts search-as-you-type as the primary catalogue search.
- Open Food Facts matching and imagery. The first catalogue implementation uses category icons.
- Fetching Open Prices in the user journey.
- Recording an unspent amount from search, browsing or selecting a result.
- Questionnaire, recurrence, dashboard, pots and encouragement implementation.
- Plus, bank-account connection and intra-bank transfers. Those are V2.
- Admin portal catalogue maintenance, unless a later scope decision adds it.
- Inventing alias values, matching rules or result-order rules.

## 4. Confirmed inputs and constraints

| Source | Constraint |
|---|---|
| `US-F15` | Provide catalogue search. When a user starts typing an item name, Unspent displays matching items from the Unspent catalogue, including names, aliases and category metadata. Search must not use a live Open Food Facts query as the primary catalogue search. |
| Requirements 5.2 | When search work begins, search the Unspent catalogue. Do not use a live Open Food Facts query as the primary catalogue search. |
| Pricing catalogue specification 3.2 | Item names, subcategories, aliases and display order are curated. Recognisable common items should take precedence in discovery. No claim of a popularity ranking is implied unless supported by suitable evidence. |
| Pricing catalogue specification 5.1 | Search must use the Unspent catalogue, including item names, relevant aliases and category metadata. It must return common items even if their external product image or price observations are unavailable. |
| Pricing catalogue specification 6.3 | Avoid live search-as-you-type against Open Food Facts. Routine catalogue browsing, search and recording must not depend on a real-time Open Food Facts request. |
| `US-PC-08` | If Open Food Facts or Open Prices is unavailable, slow, rate-limited or missing data, users can still browse and search the catalogue, select items, use displayed fallback images and record a confirmed amount. |
| `US-PC-09` | Catalogue search and favourites use stable Unspent identities, not live third-party search queries or recent price observation IDs. |
| `US-N07` | Catalogue browsing, search and recording must not depend on a live external catalogue request. |
| `US-N08` | Item discovery should be responsive from the published Unspent catalogue. External enrichment must not block discovery. |
| Published catalogue | The runtime source of truth is the published Unspent catalogue in Supabase. Signed-in users may read published items. Client apps must not write shared catalogue data. |
| Current catalogue data | `public.catalogue_items` stores `display_name`, `subcategory` and `category_key`. It does not store aliases. The 185-entry workbook has no alias column. |
| Owner search answers, 22 December 2026 | Alias matching waits until alias values are supplied. Search uses substring matching. Search ignores case, spaces and punctuation. Matches appear after 3 characters. Search uses all category metadata: category label, subcategory and category key. Search includes the user's custom items. Results are alphabetical. Before typing, show nothing. After clearing the field, show `enter search string`. When nothing matches, show `no matches`. |
| Catalogue journey | Browsing, favouriting or selecting an item does not record an unspent amount. Category browsing, favourites and custom items remain available. |
| RSD data rules | UI must not call Supabase directly. RLS is required on user-facing tables. Service-role keys must never be used in client code. Schema changes must be migrations. |
| Brand | Use the approved name, tagline, palette and logo artwork. Search results must remain labelled. Do not use uncorrected tagline lockups. Do not shame purchases or encourage skipping essential items. |

## 5. Required behaviour

These behaviours follow confirmed requirements and the owner search decisions recorded on 22 December 2026.

### 5.1 Search journey

1. A signed-in user can search the Unspent catalogue.
2. When the user starts typing an item name, Unspent displays matching items from the Unspent catalogue.
3. Search uses the published Unspent catalogue. It does not use a live Open Food Facts query as the primary catalogue search.
4. Search results use stable Unspent item identities.
5. A common catalogue item remains searchable even when it has no external product image or price observation.
6. Selecting a search result opens the existing catalogue item journey. Search itself does not record an unspent amount.
7. Category browsing, favourites and custom items remain available.

### 5.2 Match fields

1. Confirmed match fields are item names, aliases and category metadata.
2. The current published catalogue stores item display names, subcategories and category keys. Category labels exist in the approved category list.
3. Search uses all category metadata: category label, subcategory and category key.
4. Search includes the user's custom items.
5. Aliases are a confirmed search field. No alias values are present in the published catalogue or the seed workbook. On 22 December 2026 the owner decided that alias matching waits until alias values are supplied.
6. Cursor must not invent alias values or treat subcategory, notes or item codes as aliases.
7. Search uses substring matching. `Lat` finds `Latte`, and `atte` also finds `Latte`.
8. Search ignores case, spaces and punctuation.
9. Matches appear after 3 characters.
10. Matching results are ordered alphabetically.

### 5.3 Empty, cleared and no-match states

1. Before the user types, show nothing.
2. After the user clears the search field, show `enter search string`.
3. When nothing matches, show `no matches`.

### 5.4 Failures and independence

1. Search must not depend on a live Open Food Facts or Open Prices request.
2. A search failure must be visible. Failures must not be silent.
3. If a price is missing, the matching item remains selectable and recording remains possible with a user-entered amount.

## 6. Implementation details

These details were accepted by the product owner on 22 December 2026.

- Add a search field to the existing catalogue screen.
- Search through `packages/data` against published Unspent catalogue rows.
- Keep search mobile-first, portrait-first, with a labelled field, 44px tap targets and readable errors.
- Use approved brand colours and logo artwork. Do not use uncorrected tagline lockups.
- Keep the current web placeholder as a secondary surface.
- If aliases are stored, add them through a migration and a controlled catalogue import. Client apps must not write shared catalogue data.

## 7. Remaining open items

Cursor must not invent the missing rules.

| ID | Open item | Why it remains open |
|---|---|---|
| Aliases | Alias matching deferred | On 22 December 2026 the owner decided that alias matching waits until alias values are supplied. This does not block name and category search. Cursor must not invent alias values. |
| Schema | Alias storage later | No alias field is added until alias values are supplied. |

## 8. Data and security

Proposed data concepts. Schema changes still go through migrations after coding is authorised:

- Search reads the published Unspent catalogue. Shared catalogue data is not user-owned.
- Signed-in users may read published catalogue items. Client apps must not write shared catalogue data.
- If aliases are stored, they are shared catalogue reference data and follow the same signed-in read, no-client-write rule.
- User custom items, if later included in search, remain owner-only under existing RLS.
- RLS default is deny, then allow the approved read path.
- Allowed and denied access paths must both be tested.
- Schema changes go through `supabase/migrations`.
- Logs must not include secrets.

## 9. User-facing constraints

- Mobile-first, portrait-first.
- UK English.
- Search results need accessible text labels. Imagery or a category icon supports recognition and is not the only identifier.
- Clear errors that say what happened and what the user can do next.
- Searching or selecting an item does not record an unspent amount.
- Do not imply that Unspent holds money.
- Copy must follow the approved brand guidelines. Proposed personality and tone remain proposed.

## 10. Acceptance for implementation

Implementation may begin only when:

1. The product owner approves this specification, including the proposed details they accept.
2. Blocking open items in section 7 are resolved or explicitly deferred with a safe interim rule.
3. The companion summary and implementation tasks remain consistent with the approved specification.
4. The owner authorises coding for this domain.
5. The tracker records that authorisation.

This specification is approved. The section 6 implementation details are accepted. Search coding is authorised. Catalogue search is implemented.

## 11. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft catalogue search specification created for review. Confirmed `US-F15` inputs are recorded. Alias data is absent from the published catalogue and seed workbook. Open matching rules are not invented. Search coding is not authorised. |
| 0.2 | 22 December 2026 | Recorded owner answers: alias matching waits; ignore case, spaces and punctuation; match after 3 characters; search all category metadata; include custom items; alphabetical order; empty, cleared and no-match states. The match rule remains open. Search coding is not authorised. |
| 0.3 | 22 December 2026 | Recorded substring matching. Recorded owner approval of the catalogue search domain specification, acceptance of the section 6 implementation details, and authorisation to begin search coding. |
| 0.4 | 22 December 2026 | Recorded completed catalogue search implementation. Alias matching remains deferred. |
