# Unspent Catalogue Search Implementation Tasks

**Version:** 0.4  
**Date:** 22 December 2026  
**Status:** Catalogue search implementation is complete. The approved match rules are in place. Alias matching waits until alias values are supplied. Search coding was authorised on 22 December 2026.

## 1. Sources

- [unspent_CATALOGUE_SEARCH_DOMAIN.md](unspent_CATALOGUE_SEARCH_DOMAIN.md)
- [unspent_CATALOGUE_SEARCH_DOMAIN_SUMMARY.md](unspent_CATALOGUE_SEARCH_DOMAIN_SUMMARY.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-F15`, sections 5.2 and 7
- [unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md](unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md)
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md)
- RSD architecture, data modelling, UX, testing and development guides

## 2. Preconditions

- [x] Product owner approves the catalogue search domain specification.
- [x] Blocking open items in the domain specification are resolved or explicitly deferred with a safe interim rule.
- [x] Alias matching waits until alias values are supplied. Cursor must not invent aliases.
- [x] Search uses substring matching.
- [x] Search ignores case, spaces and punctuation. Matches appear after 3 characters.
- [x] Search uses category label, subcategory and category key, and includes custom items.
- [x] Results are alphabetical. Empty, cleared and no-match states are confirmed.
- [x] The search section 6 implementation details are accepted.
- [x] Owner authorises implementation of this domain.

## 3. Implementation tasks

Do not start these tasks until section 2 is complete.

### 3.1 Data-access

- [x] 3.1.1 Add Unspent catalogue search operations to `packages/data`. Keep UI free of direct Supabase or external API calls.
- [x] 3.1.2 Search published Unspent catalogue items by the approved name, alias and category metadata rules. Do not invent those rules. Alias matching waits until alias values are supplied.
- [x] 3.1.3 Fail clearly when search cannot be completed.
- [x] 3.1.4 Keep search independent of a live Open Food Facts query.

### 3.2 Schema and access control

- [x] 3.2.1 Add a migration only if an approved alias or search field is required. No migration was required. Alias storage waits until alias values are supplied.
- [x] 3.2.2 Keep published catalogue reads signed-in and shared catalogue writes closed to client apps.
- [x] 3.2.3 Document allowed and denied access paths.

### 3.3 Search journeys

- [x] 3.3.1 Show matching Unspent catalogue items when the user starts typing an item name.
- [x] 3.3.2 Open the existing item journey from a search result. Do not record an unspent amount from search.
- [x] 3.3.3 Keep category browsing, favourites and custom items available.
- [x] 3.3.4 Keep recording, questionnaire, recurrence, dashboard, pots and encouragement screens out of this domain.

### 3.4 Interface and copy

- [x] 3.4.1 Build mobile-first search from shared components.
- [x] 3.4.2 Use approved brand colours and logo artwork. Do not use uncorrected tagline lockups.
- [x] 3.4.3 Show clear, actionable errors for failed search and unauthenticated access.
- [x] 3.4.4 Meet WCAG 2.1 AA targets, including labels, contrast and 44px tap targets.
- [x] 3.4.5 Keep search copy from implying that Unspent holds money.

### 3.5 Verification

- [x] 3.5.1 Add Jest tests for the approved match rules, missing alias handling and search helpers.
- [x] 3.5.2 Add tests for allowed and denied catalogue search access.
- [x] 3.5.3 Run lint, Jest, typecheck and web build.
- [x] 3.5.4 Manually check typing, matching, no-match and failure states.
- [x] 3.5.5 Record results and propose tracker updates.

## 4. Test plan

### 4.1 Unit tests

- Search helpers reject unauthenticated access.
- Search uses published Unspent catalogue identities.
- Search does not call Open Food Facts.
- A missing price does not hide a matching item.

### 4.2 Integration checks

- UI search flows call `packages/data`, not Supabase or Open Food Facts directly.
- A signed-in user can search published catalogue items.
- Signed-out search is denied.
- Client apps cannot write shared catalogue data.

### 4.3 Manual testing

- Start typing an item name and see matching Unspent catalogue items.
- Open a result and confirm search did not record an unspent amount.
- Confirm category browsing still works.
- Confirm a common item such as KitKat 4 Finger can be found without an external image or price observation.

### 4.4 Negative and edge cases

- Unauthenticated search attempt.
- Network or search failure.
- No matching items, once the no-match rule is confirmed.
- Alias match, once alias values and storage are confirmed.
- Cleared search field, once the empty-state rule is confirmed.

## 5. Verification record

Search coding was authorised on 22 December 2026. Implementation and verification are recorded below.

- Data tests: 28 suites, 126 tests passed, including catalogue search helpers, signed-out rejection, signed-in published and custom-item search, and a full published catalogue read.
- Typecheck, lint and web build passed.
- Browser checks on Expo web: fewer than 3 characters did not search; `kit` found KitKat 2 Finger, KitKat 4 Finger and KitKat Chunky in alphabetical order; `att` found Latte items; `KIT KAT` and `kit-kat` ignored case, spaces and punctuation; `choc` matched subcategory metadata; `sna` matched category metadata; `shop` found the custom item Corner shop tea; clearing the field showed `enter search string`; `zzz` showed `no matches`; opening KitKat 4 Finger did not record an event; snacks browsing still worked.
- Alias matching remains deferred. No alias values were invented. No schema change was required.
- The temporary verification user was removed afterwards.

## 6. Spec verification

After implementation, review the finished code against:

- [unspent_CATALOGUE_SEARCH_DOMAIN.md](unspent_CATALOGUE_SEARCH_DOMAIN.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) sections 5.2 and 7
- [unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md](unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md) sections 5.1 and 11
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md) approved identity decisions
- RSD data-access, RLS, testing and accessibility constraints

Record any deviation. Do not invent remaining open rules.

## 7. Execution rule

Execute one task or sub-task at a time after approval. Do not start section 3 while section 2 remains incomplete.

## 8. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft catalogue search implementation tasks created for review. Coding is not authorised. |
| 0.2 | 22 December 2026 | Recorded owner search answers except the match rule. Coding is not authorised. |
| 0.3 | 22 December 2026 | Recorded substring matching, specification approval and search coding authorisation. |
| 0.4 | 22 December 2026 | Recorded completed catalogue search implementation and verification. Alias matching remains deferred. |
