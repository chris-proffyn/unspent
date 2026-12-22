# Unspent: Pricing Catalogue Functional Specification

**Version:** 0.5  
**Date:** 22 December 2026  
**Status:** Approved by the product owner on 22 December 2026, with the review decisions in section 1.3. Catalogue coding was authorised on 22 December 2026. The first Unspent-owned catalogue implementation is in place.  
**Scope:** V1 pricing catalogue, product discovery, price comparisons and external-data enrichment  
**Owner:** Product owner

## 1. Purpose

Unspent helps people recognise and record money they have consciously chosen not to spend. This includes both avoiding a purchase and choosing a lower-cost alternative to the purchase they would otherwise have made.

The catalogue must make common everyday spending opportunities easy to discover, irrespective of the completeness of external datasets. It must also reflect the difference between the price paid on the high street, in a convenience shop or at another point of purchase, and the cost of obtaining an equivalent or suitable alternative more economically.

This specification changes the existing catalogue and pricing requirements in `unspent_PRODUCT_REQUIREMENTS.md`. It does not change the product proposition, the Plus subscription, bank-transfer scope or the distinction between recorded unspent amounts and money actually transferred.

### 1.1 Problem

The existing catalogue is driven by recent UK Open Prices observations and associated Open Food Facts records. This can omit widely recognised products simply because there has been no recent price submission. Standard KitKat bars are an example of the observed coverage problem.

A crowdsourced price observation is also not necessarily representative of the on-the-go price that a user would have paid. Supermarket and multipack prices alone can understate the amount potentially avoided when a user changes a spending habit.

### 1.2 Product decisions

The following direction has been confirmed by the product owner:

- Unspent will own and maintain its core catalogue of common items and activities.
- The catalogue will use the nine existing spending categories.
- Where applicable, the catalogue will record both street prices and supermarket prices.
- Unspent will use Open Food Facts to enrich catalogue entries, particularly with recognisable product images.
- Neither an Open Food Facts record nor a recent Open Prices observation will be a prerequisite for an item appearing in the catalogue.

The detailed workflows, data structures and operational controls below are approved together with the review decisions in section 1.3. Where a review decision differs from earlier wording in this specification, the review decision applies. This specification does not authorise implementation or change any RSD delivery or security gates.

### 1.3 Review decisions

On 22 December 2026 the product owner confirmed:

- The initial Unspent catalogue is the 185-entry UK/GBP workbook `unspent_UK_Price_Catalogue_v0.1.xlsx`.
- The street price is the default expected price. Where a supermarket or alternative price exists, show it as a lower-cost option.
- A user-adjusted price remains that user's standing price for the item.
- If a catalogue item has no usable street price, show the item and ask the user to enter a price.
- Show unverified starter estimates as default prices, labelled as estimates, and let the user adjust them.
- Where a supermarket or alternative price exists, show the street price, the pack or period cost, the equivalent unit price and the illustrative saving.
- Use one UK-wide GBP price set. Do not vary prices by region in the first catalogue.
- Use regular prices only for defaults and suggested savings. Do not use promotions or loyalty-only prices.
- Store the published catalogue in Supabase. Signed-in users may read it. Client apps must not write shared catalogue data.
- Clear existing source-led favourites and standing prices and start the Unspent catalogue fresh.
- Do not fetch Open Prices in the user journey. Keep Open Prices as optional research outside that journey.
- Ship the first implementation with category icons. Add Open Food Facts matching later. Do not block browsing if an image is unavailable.
- Maintain the catalogue through controlled imports. Do not add an admin portal in this work.
- A recorded event keeps the richer snapshot: comparison inputs, item identity, quantity, currency, calculation method, provenance, confirmed amount and event date.
- Do not record a multipack saving unless the user confirms a comparable quantity. Do not count the same benefit both when buying a pack and when using its contents.

Live catalogue search was later specified, authorised and implemented against the Unspent catalogue. Alias matching waits until alias values are supplied. Catalogue coding was authorised on 22 December 2026.

## 2. Catalogue ownership and external sources

| Information | Authoritative source for Unspent | Role of external data |
|---|---|---|
| Catalogue item identity, name and status | Unspent | Optional enrichment or candidate discovery |
| Category, subcategory and display order | Unspent | Reuse suitable taxonomy concepts where helpful and permitted |
| Default street price | Unspent price catalogue | Published observations, research and approved estimates may inform it |
| Default supermarket or alternative price | Unspent price catalogue | Published observations, research and approved estimates may inform it |
| Alternative descriptions and comparison units | Unspent | External packaging details may help establish equivalence |
| Images and external product identifiers | Unspent's approved item-to-product association | Open Food Facts as the preferred source for packaged food images |
| Additional price observations | Independently identified external evidence | Open Prices as an optional enrichment/research source, not the catalogue authority |
| Actual and usual prices for an individual | User | Overrides apply only to that user's recording experience |

Catalogue membership and display order must not be derived from a recent-price query, availability of a barcode, an external search response or an image download. All item visibility decisions belong to Unspent.

External datasets must be treated as potentially incomplete and unverified. No external refresh may automatically overwrite an approved Unspent default price or remove an item.

## 3. Catalogue structure

### 3.1 Existing spending categories

Preserve the existing category hierarchy and identifiers. The following are the category labels and display codes in the current user interface; existing persistent category IDs should be retained.

| Code | Category | Example coverage |
|---|---|---|
| Cf | Coffee or drinks on the go | Coffee, tea, bottled water, soft drinks |
| Sn | Snacks and treats | Chocolate bars, crisps, biscuits, sweets |
| Lu | Lunch on the go | Sandwiches, wraps, salads, meal deals |
| Ml | Takeaways or meals out | Pizza, burgers, curries, restaurant meals |
| Dr | Social drinks | Pub and bar drinks, non-alcoholic alternatives |
| Tr | Travel or taxis | Taxi journeys, buses, rail, avoidable journey costs |
| Sh | Shopping | Everyday discretionary purchases and less expensive substitutes |
| En | Entertainment | Cinema, events and other leisure activities |
| Su | Subscriptions | Streaming, music and other recurrent discretionary services |

The catalogue supports useful subcategories within each category, for example chocolate bars, crisps and biscuits within Snacks and treats. Food-specific Open Food Facts categories may help match packaged products but must not override Unspent's spending categories.

### 3.2 Catalogue entries

Each entry represents a recognisable spending opportunity, not necessarily a unique retail SKU. Entries may be:

- Branded products, such as a KitKat 4 Finger bar.
- Generic products, such as a regular takeaway latte.
- Activities or services, such as a short taxi journey or cinema ticket.
- Recurring services, such as a monthly streaming subscription.

Maintain a stable, unique Unspent item ID independent of barcodes, current price, display name and external IDs. A catalogue item may be associated with multiple retail-pack variants of the same underlying product. A single item may have zero, one or several lower-cost alternatives.

Catalogue items are grouped logically, avoiding unnecessary duplicate entries for every retailer, minor packaging variation or barcode. Distinct products or materially different sizes should be separate entries where that distinction affects the spending opportunity.

Item names, subcategories, aliases and display order are curated rather than auto-generated solely from recent prices. Recognisable common items should take precedence in discovery. No claim of a popularity ranking is implied unless supported by suitable evidence.

### 3.3 Initial catalogue

Use `unspent_UK_Price_Catalogue_v0.1.xlsx` as the initial UK/GBP seed input. It contains 185 entries in separate worksheets for the nine categories. The source-backed figures are examples of observed or published prices, not automatically national averages; unverified starter estimates are explicitly identified.

The spreadsheet is a managed authoring and import input. The published Unspent catalogue is the runtime source of truth. The spreadsheet should not be queried directly by the mobile application.

The initial catalogue should evolve as users' needs, research and coverage become clearer. UK/GBP is the scope of this seed, not an assumption that all future markets or currencies will be identical.

## 4. Pricing model

### 4.1 Definitions

| Term | Definition |
|---|---|
| Street price | A reference price for the normal discretionary purchase in the relevant context, such as a single chocolate bar from a convenience shop, a coffee from a café, a pub drink, or a full-price cinema ticket. It is not necessarily a physical high-street shop or a nationwide average. |
| Supermarket price | The price for the same product or a comparable equivalent bought from a supermarket, including a qualifying multipack. |
| Alternative price | The cost of a clearly described lower-cost substitute, service, home-prepared equivalent, discounted option or plan. Supermarket pricing is one type of alternative pricing. |
| Comparison unit | A standard unit for comparing costs, such as one bar of a stated size, one serving, one journey or one month. |
| Pack or period price | The full purchase price of a pack or defined billing period. |
| Equivalent units | The number of comparison units provided by that pack or period, which may be fractional for volume-based comparisons. |
| Suggested saving | An illustrative difference between a default street price and a comparable alternative cost. |
| Recorded unspent amount | The positive difference that a user confirms between their expected purchase and their actual spending for the relevant decision. It is not a bank balance or proof of a transfer. |

A street price is a reference for the user's expected spending decision. It must not be presented as a guaranteed local price. Where both retail prices are comparable, show the supermarket price explicitly, rather than burying it in a generic alternative label.

### 4.2 Comparison types

| Type | Description | Example |
|---|---|---|
| Avoid | A discretionary purchase was not made. | Skip an impulse purchase the user did not need. |
| Same product, lower price | Same product and comparable size, bought more economically. | Purchase individual KitKat bars via a supermarket multipack. |
| Substitute | A different but acceptable alternative chosen by the user. | Make a coffee at home rather than buy one from a café. |
| Change channel or service | A cheaper delivery method, journey or offering. | Take a bus rather than a taxi. |
| Change plan or frequency | A genuine reduction in the recurring or periodic cost. | Choose a less expensive streaming tier. |

Do not imply that a substitute is identical to the original product. Identify meaningful differences, including size, serving, quality, service, time, eligibility, membership, commitment, fees or upfront costs. Only display an equivalent-unit comparison when its basis is explainable.

Unspent must not encourage users to skip essential purchases, meals, medication, necessary transport or other essential expenditure. Lower-cost alternatives and avoidance decisions are optional and user-led.

### 4.3 Calculations

For a comparable pack or period:

- Alternative cost per comparison unit = full pack or period price / equivalent units.
- Potential saving per comparison unit = street price per unit - alternative price per unit.
- Potential saving percentage = potential saving per unit / street price per unit × 100, when the street price is greater than zero.

If a required price or conversion factor is missing, the comparison is unavailable. Do not interpret missing values as zero. If the alternative costs as much as or more than the original, do not present a positive saving.

The amount recorded for a confirmed event is based on the user's expected and actual spend for the same quantity and comparable time period:

- Avoided purchase: actual spend = zero for the purchase not made.
- Lower-cost choice: recorded unspent amount = max(0, expected spend - actual spend).

A zero or negative difference is not a qualifying positive unspent amount. For V1, propose showing an explanatory message and allowing cancellation or correction, rather than recording a saving.

Store monetary amounts as integer minor units or an equivalent exact decimal representation. Preserve sufficient precision for quantity and cost conversions; round at the confirmed event total to the currency's minor unit. Calculate percentages from the underlying amounts, and do not use rounded display values to compound calculations. Define and test the rounding convention during implementation.

### 4.4 Example: KitKat 4 Finger

Illustrative seed values from the initial workbook, not a universal street price:

| Price | Value |
|---|---:|
| Street reference price, single 41.5g bar | £1.29 |
| Supermarket price, 4 × 41.5g bars | £2.00 |
| Equivalent price per bar | £0.50 |
| Illustrative saving per bar | £0.79 |
| Illustrative reduction | 61.2% |

If the user would otherwise have bought four equivalent single bars, and actually bought the £2.00 supermarket multipack, the demonstrated comparison is £5.16 versus £2.00, giving £3.16 of potential total savings.

If the user would only have bought one bar, purchasing the whole multipack may cost more upfront. Unspent must not record £3.16 as unspent simply because a pack was purchased, and must not claim that £0.79 has been saved in cash before the user confirms a valid like-for-like decision. Present the upfront cost and per-unit equivalent clearly.

For multipack use over time, the proposed V1 approach is to let the user confirm a genuine comparable quantity or confirm a per-unit comparison as an individual consumption/purchase-replacement event. Do not count the same benefit both when buying the pack and when consuming its contents. A pack-inventory or automatic amortisation feature is not part of this scope.

For an annual subscription alternative, show the full annual cost, monthly equivalent and commitment. Do not treat the monthly equivalent as an immediate bankable saving when the user has paid the entire annual fee upfront.

### 4.5 Price evidence and confidence

Each independently maintained default price or alternative price must have its own provenance. Record, where available:

- Price amount, currency, comparison or purchase unit and packaging/period.
- Price channel, retailer/service provider or relevant market.
- Geography or applicability, and any material conditions.
- Basis: observed single price, published price or tariff, indicative benchmark, promotion, or unverified estimate.
- Source name and link/reference; observation or publication date if known, and date researched.
- Review date, approval state and any validity or expiry date.

Do not infer an observation date from the catalogue import date. A single retailer observation must not be relabelled as a UK average. Time-limited promotions and loyalty-only prices must be distinguished from regular prices.

A sourced price may still be unsuitable or stale. An estimate may be published as a user-editable guide only when explicitly labelled as such. Unknown prices remain missing. User-entered prices are personal observations, not automatically approved defaults for all users.

## 5. User experience

### 5.1 Browse and select

1. The user enters the existing visual catalogue and selects a category, searches or accesses favourites.
2. Unspent presents active entries using recognisable names, images or fallback visuals and available reference prices.
3. The user chooses an item. Unspent presents its usual/street price and, if available, relevant supermarket or alternative options with the comparison basis.
4. The user records an avoided purchase or selects a lower-cost alternative.
5. The user confirms or adjusts expected spend, actual spend and relevant quantity. The calculated amount is visible before confirmation.
6. Only a qualifying confirmed amount creates an unspent event under existing recording, dashboard and allocation requirements.

Search must use the Unspent catalogue, including item names, relevant aliases and category metadata. It must return common items even if their external product image or price observations are unavailable. The application must not use a live Open Food Facts query as the primary catalogue search.

### 5.2 Price display and controls

- At a glance, identify the normal reference price and a genuinely comparable alternative where available.
- Distinguish a whole pack or periodic payment from its equivalent unit price; label both.
- Label reference prices as suggested, approximate or estimated, according to their basis.
- Allow the user to adjust the default street price and the actual or alternative price before confirmation.
- Support a user-entered alternative or manual/custom item if no satisfactory catalogue comparison exists, in line with the existing proposed manual-entry requirement.
- If personal usual-price preferences are supported, use them in preference to global defaults for that user. Provide a clear way to return to the catalogue default. Do not silently convert a one-off adjustment into a persistent preference.
- If a price is missing or the external image service fails, the item remains selectable and recording remains possible with a user-entered amount.
- Expose source, date, basis and key comparison conditions through an accessible detail view without cluttering the primary journey.

No user must choose an alternative merely because it is cheaper. Unspent supports the user's own decision and confirms the actual amount relevant to that decision.

### 5.3 Favourites, recurrence and historical values

Favourite associations use stable Unspent item IDs. A catalogue update must not remove a favourite or change a previously confirmed event.

Recurring savings opportunities may propose a value based on the user's saved usual price and selected alternative. A catalogue price change must not silently revise an existing commitment or confirmed amount. For V1, propose preserving the configured opportunity values until the user reviews and updates them explicitly. The user can edit the amount when confirming an occurrence.

Each confirmed event retains the comparison inputs, item ID (if available), relevant display name/variant, quantity, currency, calculation method and confirmed amount. Retain provenance or published catalogue revision sufficient to explain the value. Future price updates must not retrospectively alter dashboards, pots, pending eligibility or confirmed bank transfers.

## 6. Open Food Facts integration

### 6.1 Purpose and permitted use

Use Open Food Facts as the preferred enrichment service for packaged food and drink catalogue entries. Its role is to help users recognise products visually and to provide external product metadata useful for matching and comparing equivalent pack sizes.

Relevant enrichment may include:

- Product barcode (GTIN/EAN as a string, preserving leading zeros).
- Product name, brand and quantity or pack size.
- Front-of-pack product image and a suitable display-resolution variant.
- External product page link, image provenance and attribution.
- Relevant food taxonomy metadata where useful for matching.

Do not ingest nutrition, ingredients or other product data solely because it is available, unless required by a separately approved feature. Do not build the catalogue from all available external products.

### 6.2 Matching workflow

1. An active or draft Unspent catalogue entry exists independently of Open Food Facts.
2. If a known barcode is available, retrieve the associated external product record and verify the intended product, pack size and image.
3. Otherwise, perform a background candidate search using brand, product name and size, preferring relevant UK/English packaging.
4. Validate brand, variant and quantity. Select an appropriate front-of-pack image with recorded confidence.
5. Route ambiguous, low-confidence, missing or contradictory matches for review. Do not silently attach a different flavour, brand, multipack image or pack size when that would be misleading.
6. Maintain a separate approved relationship between the Unspent item and one or more external product variants. The street-size product and supermarket multipack may have different barcodes.
7. Publish only approved or otherwise high-confidence, policy-compliant matches. An unmatched item uses its fallback visual.

Example: the main KitKat 4 Finger entry may link to a single-bar Open Food Facts record for display, with a separate multipack association to validate the supermarket comparison. The price records remain Unspent-owned.

### 6.3 Image handling and resilience

- Prefer a clear, relevant front-of-pack image. Use home-market packaging where suitable.
- Store the external source URL, attribution, licence reference and verification date. Cache a reference or approved image copy subject to licensing and source policies.
- Resolve catalogue images independently of live product API availability. Routine catalogue browsing, search and recording must not depend on a real-time Open Food Facts request.
- Use a suitable Unspent-owned or appropriately licensed fallback image/icon for generic products, activities, non-food items, missing images and failed requests.
- Images supplement, rather than replace, accessible item labels.
- Allow a curator to replace an incorrect image without changing the catalogue identity or all prices.
- Use an appropriate background fetch/refresh process with caching, throttling, retry/backoff, failure logging and manual review. Avoid live search-as-you-type against Open Food Facts.
- Respect the current provider requirements, including identification through a custom User-Agent and rate limits. At implementation, verify the supported API version, current response fields and usage terms. Use official bulk data/image guidance when the volume justifies it.

### 6.4 Licensing and attribution

Open Food Facts publishes database rights under the Open Database License (ODbL), individual database contents under the Database Contents License, and product photos under a Creative Commons Attribution-ShareAlike licence. Images may also include packaging artwork or other elements subject to third-party rights.

The integration must:

- Follow the current reuse terms, required attribution, image licence and applicable share-alike obligations.
- Maintain independently researched Unspent prices and catalogue data separately from external data and image assets, with their provenance retained.
- Retain sufficient photo attribution to identify the appropriate source/creator, licence and original product/image reference, and indicate modifications where required.
- Provide accessible in-app acknowledgement and image-specific attribution in accordance with the applicable licence.
- Avoid deriving or redistributing a combined dataset without assessing the applicable database licence and share-alike obligations. Merely storing data in separate tables is not a guarantee of compliance.
- Use no unauthorised retailer or manufacturer photography as a fallback.

Verify production reuse and caching arrangements with current provider terms and appropriate licensing review before release. No assumption is made that every externally supplied image is suitable or cleared for every use.

Official documentation is listed in section 14.

## 7. Open Prices and other price sources

Open Prices may remain available as an optional price-research and evidence source. It must not be the authoritative catalogue or a mandatory dependency.

Expected behaviour:

- Look up relevant observations for existing Unspent entries and appropriate product variants.
- Consider country, shop/channel, currency, date, product size, promotion and applicable conditions.
- Present observations for review or as candidate evidence, not as automatically published price defaults.
- Ignore unsuitable comparisons or identify them separately.
- Respect Open Prices licensing, attribution and rate limits. For volume use, follow its official bulk-data guidance.
- Maintain price evidence provenance and the independent catalogue boundary.
- If no observations exist, retain the entry and rely on other properly sourced or clearly estimated defaults.

Other evidence may include publicly published retailer listings, provider tariffs, menu prices, independent price research and manually observed prices, subject to their terms and suitability. Prefer source URLs and facts over copying retailer datasets or images without permission. Record estimates distinctly as unverified.

## 8. Functional data model

The following describes logical records and relationships, not a mandatory database schema or implementation stack.

| Record | Required information |
|---|---|
| Catalogue category/subcategory | Stable ID, parent where relevant, display name, sort order and status |
| Catalogue item | Stable ID, category, subcategory, display name, aliases, type, comparison unit, optional size/brand, status, display order, revision |
| Reference street price | Item ID, monetary amount, currency, unit, channel, region/applicability, evidence basis, source reference/date, review and approval metadata |
| Alternative | Stable alternative ID, item ID, comparison type, description, channel, pack/period amount, currency, equivalent units, conditions, price provenance, status and revision |
| External product association | Item and/or alternative ID, provider, external product code, matched brand/variant/size, match status, confidence or review outcome, last verified date |
| Image asset/reference | Linked item or alternative, image source, source URL, display/cached reference, attribution and licence, verification date, status |
| User price preference (proposed) | User ID, item/alternative ID, usual or preferred amount, currency/unit, updated date |
| Confirmed unspent event | Existing event identity and user relationship, item/alternative reference if applicable, snapshot of inputs, quantity/period, display label, confirmed amount, currency, provenance or catalogue revision |

The catalogue supports a one-to-many relationship between each item and alternatives, reference prices and product associations, even where the initial spreadsheet records only one of each. The V1 user experience may present one approved current street reference and a curated subset of alternatives for the applicable market.

Unknown and not-applicable values must be distinguished from actual zero cost. Retired items remain resolvable for historical references. User-specific prices must be isolated from the shared catalogue and other users.

## 9. Catalogue administration and import

Unspent needs a controlled mechanism to create, amend, review, publish, archive and refresh its catalogue. This does not require a new consumer-facing or administrator portal for V1; controlled imports and privileged maintenance workflows are sufficient if approved.

### 9.1 Initial import

Map the existing nine-sheet workbook to the logical records:

| Workbook field | Destination |
|---|---|
| Worksheet/category, Item ID, Subcategory, Item | Category mapping and core item identity |
| Comparison unit / size | Canonical comparison basis |
| Street channel, Street price (£), Street price basis | Reference street price |
| Lower-cost channel, Supermarket / alternative purchase | Alternative identity, channel and description |
| Pack / period (£), Equivalent units | Full alternative cost and unit conversion |
| Price per unit (£), Saving per unit (£), Saving % | Derived values; recalculate and validate, not authoritative stored inputs |
| Lower-cost price basis, Comparison type | Alternative provenance and type |
| Street source, Lower-cost source, Notes / conditions | Separate evidence references, comparison conditions and relevant source hyperlinks |

Extend the import format, or maintain a separate enrichment manifest, with external codes, image references, attribution, market/currency, observation date where available, reviewed date, approval status and other required metadata. These fields are not assumed to exist in the initial workbook.

Validation must detect missing/duplicate IDs, invalid category mapping, malformed currencies or amounts, invalid unit conversions, ambiguous comparisons, missing applicable provenance and formula inconsistencies. Preserve stable IDs across imports and avoid duplicate catalogue entries on repeat import. Import only values and approved metadata, not executable spreadsheet content.

A source or alternative may be absent without preventing item import. A missing price must not be imported as zero. Produce a reviewable import report separating successful records, estimates, warnings, duplicates and rejected records.

### 9.2 Maintenance and publication

- Allow authorised maintainers to add common items, update names/categories/aliases, approve prices and alternatives, refresh image associations and retire items.
- Maintain draft and published versions, with review and a recorded audit trail of changes.
- Review price evidence periodically and on expiry, according to an agreed policy. Prioritise popular items, stale estimates and reported inaccuracies.
- Expose stale/missing/unverified price states in an appropriate manner. Do not silently treat stale evidence as current verification.
- Allow user feedback on an incorrect image, price or missing item through an approved mechanism; feedback informs review, not automatic publication.
- Roll back an unsuccessful or unsuitable catalogue publication without retrospectively changing any confirmed user data.

## 10. Migration and delivery

1. Inspect the current catalogue implementation, existing persistent IDs, favourites, recurring opportunities, event history and price-selection logic. Identify components currently dependent on recent Open Prices results.
2. Create the Unspent-owned catalogue from the initial workbook, map its categories to the existing hierarchy and validate data and provenance.
3. Preserve or map existing item IDs where possible; record explicit legacy-to-new mappings. Do not merge ambiguous products or rewrite historical amounts.
4. Establish product associations and imagery using the matching process in section 6. Keep unmatched items independently usable.
5. Replace runtime catalogue discovery with published Unspent items and switch default price resolution to the Unspent catalogue and approved personal overrides.
6. Reclassify Open Prices as optional evidence/enrichment and remove the dependency on recent price availability.
7. Validate catalogue coverage, user-facing comparisons, existing favourites, recurring opportunities, historical records and failure cases. Use a staged release with a rollback plan.
8. Update the product requirements, domain specifications, data model, acceptance tests, project status tracker and relevant architecture/operational documentation under applicable RSD controls.

The migration must maintain existing users' records, allocations, recurrence settings and transfer reconciliation. Legacy items that no longer appear in normal discovery must remain available to historical records and associated existing user settings. Do not automatically replace a user's configured price with a new global reference.

No live bank integration or other unrelated scope change is required by this specification.

## 11. Acceptance criteria

| ID | Acceptance criterion |
|---|---|
| US-PC-01 | All nine existing categories remain available; the 185-entry seed imports and is discoverable independently of external data coverage, subject to validation and approved publication. |
| US-PC-02 | A standard KitKat 4 Finger item can appear in Snacks and treats even when it has no recent Open Prices observation and no matching Open Food Facts image. |
| US-PC-03 | With the illustrative KitKat values of £1.29 for a single bar and £2.00 for four comparable bars, the app correctly presents £0.50 per bar, £0.79 potential per-bar reduction and approximately 61.2%, while retaining and showing the £2.00 pack price. |
| US-PC-04 | Selecting a lower-cost route, substitute or subscription plan identifies the nature and conditions of the alternative rather than implying identical goods/services. Full period costs and commitment are visible where material. |
| US-PC-05 | A user can confirm or override expected and actual amounts. Recording £3.20 expected and £2.00 actual produces £1.20; confirming an avoided discretionary £3.20 purchase produces £3.20. Missing prices do not become zero. Equal or higher actual spend does not produce a positive recorded saving. |
| US-PC-06 | The app does not record a multipack's entire hypothetical saving unless the user confirms an appropriate comparable purchase quantity. It does not double count the pack purchase and per-unit benefit. |
| US-PC-07 | The app retrieves a verified, correctly matched front-of-pack image where available, retaining external association and licence/attribution data. An ambiguous product match is not published as a successful match without appropriate approval. |
| US-PC-08 | If Open Food Facts/Open Prices is unavailable, slow, rate-limited or missing data, users can still browse/search the catalogue, select items, use displayed fallback images and record a confirmed amount. |
| US-PC-09 | Catalogue search and favourites use stable Unspent identities, not live third-party search queries or recent price observation IDs. |
| US-PC-10 | Changing an approved catalogue price does not alter previously confirmed events, historical totals, pot allocations, transfer amounts or configured recurring opportunity values without the applicable explicit review/reconciliation action. |
| US-PC-11 | Estimates, sourced prices, applicable dates, promotional/eligibility conditions and missing values are distinguishable. The user can inspect the basis for the comparison. |
| US-PC-12 | Import validation rejects invalid amounts and conversions, reports issues, preserves stable IDs and is repeatable without duplication. Calculated workbook fields are independently recalculated. |
| US-PC-13 | An external refresh proposes enrichment or evidence and cannot silently remove catalogue entries, change approved price defaults or replace a correct match with a mismatched product. |
| US-PC-14 | Access controls prevent unauthorised changes to shared catalogue data. Personal overrides are private and do not update shared defaults. Catalogue updates can be reviewed, traced and rolled back. |
| US-PC-15 | Images have accessible labels/fallbacks, and third-party data attribution and licence obligations have been assessed and implemented before production use. |
| US-PC-16 | Migration preserves existing user data and category associations, with explicit mappings for replaced or archived entries and no retrospective changes to confirmed monetary values. |

## 12. Documentation amendments

Use this section as a change guide when integrating the specification into the existing documentation baseline.

| Existing product requirement | Required update |
|---|---|
| Section 3.1, US-C03 | Replace with: "Unspent owns and maintains a curated catalogue of common spending opportunities and default prices, including street prices and supermarket or other lower-cost alternative prices where applicable. Open Food Facts provides optional product enrichment and imagery; Open Prices may inform price research. Users can adjust defaults for their own circumstances." |
| Section 4.1, step 3 | Present the normal reference price and applicable lower-cost alternatives, using personal defaults where appropriate. Show comparable quantities and full pack/period cost. Allow the user to confirm or edit the expected and actual amounts. |
| Section 5.2, US-F10 | Retain visual discovery; clarify that the catalogue is Unspent-owned, uses the existing categories, and is independent of external coverage. |
| Section 5.2, US-F11 | Replace external-source-led defaults with the pricing model and optional enrichment in this specification. |
| Section 5.2, US-F12–14 | Retain user price adjustment, favourites and proposed manual fallback; add separate expected/actual prices, stable item IDs and operation with missing external data. |
| Section 5.2 acceptance criteria | Extend with US-PC-01–16 and the comparison, provenance, image fallback, migration and history safeguards specified here. |
| Section 5.3, US-F20–22 | Retain amount/event requirements; explicitly support comparable unit, quantity and period, confirmed actual/expected inputs, pack-cost transparency and avoidance of duplicate savings. |
| Section 6 terminology | Add street price, supermarket price, alternative price, comparison unit, pack/period price and suggested saving; retain the recorded/allocated/transferred distinctions. |
| Section 7, US-N04/07/08/09 | Add price precision, independent catalogue availability, non-blocking external enrichment, identity migration and ingestion/calculation tests. |
| Section 9, US-D03 | Record the approved catalogue-ownership direction, nine categories and dual-price approach. Preserve outstanding policy decisions for sourcing, reviewing, personalisation, operations, licensing and detailed fallback. |
| Section 10, V1 release acceptance | Require the approved catalogue migration, validation of price comparisons, independent item discovery and compliant imagery/evidence use. |

The product description's promise of default item pricing remains appropriate; it does not need to name a particular external service. Detailed architecture and schema changes should follow approvals rather than being assumed from this document.

## 13. Open decisions and dependencies

The proposed functional direction can be incorporated into the documentation now. Confirm these implementation and operational details before release:

- Target breadth and prioritisation of common items beyond the 185-entry seed.
- UK market/regional price policy, treatment of London and other regional variation, and any future market/currency support.
- Which approved sources and aggregation rules determine default prices; minimum evidence for a representative price; frequency and staleness thresholds.
- Whether and how to use promotions, loyalty prices and estimates in suggested savings.
- Exact user preference persistence, rounding, comparable quantity and recurring-period handling; per-unit confirmation policy for multipacks and prepaid plans.
- Catalogue maintenance roles, publication authority, review workflow and feedback mechanism.
- External product match confidence thresholds, image selection/caching, attribution and licence compliance.
- Migration mappings, fallback for legacy/custom items and tests appropriate to the current codebase.
- Final functional scope and delivery approval according to the existing project status tracker and RSD governance.

## 14. Reference sources

**Internal project references**

- `unspent_PRODUCT_REQUIREMENTS.md`, v0.1, 22 December 2026, especially US-C03, section 4.1, US-F10–14, US-F20–22 and US-D03.
- `unspent_PRODUCT_DESCRIPTION.md`.
- `unspent_UK_Price_Catalogue_v0.1.xlsx`, initial nine-category, 185-item UK price seed, 22 December 2026.
- Product-owner clarification in the pricing catalogue discussion, 22 December 2026.

**External integration references** (official documentation checked 22 December 2026; revalidate terms and API behaviour before implementation)

- Open Food Facts: [API overview, usage, licensing and rate limits](https://openfoodfacts.github.io/documentation/docs/Product-Opener/api/).
- Open Food Facts: [Licence guidance for data and product images](https://openfoodfacts.github.io/documentation/docs/Product-Opener/api/tutorials/license-be-on-the-legal-side/).
- Open Prices: [Data access, exports and licensing](https://openfoodfacts.github.io/open-prices/guides/data/).
- Open Prices: [Project documentation](https://openfoodfacts.github.io/open-prices/).

## 15. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Defines an Unspent-owned catalogue, street/supermarket/alternative price comparison, Open Food Facts visual enrichment, optional Open Prices evidence, operational maintenance, migration and documentation amendments. |
| 0.2 | 22 December 2026 | Section 12 documentation amendments were applied to the product requirements, catalogue domain documents and project status tracker. The specification remains draft. Detailed workflows remain proposed. Implementation is not authorised. |
| 0.3 | 22 December 2026 | Product owner approved the specification with the section 1.3 review decisions. Catalogue coding is not authorised. |
| 0.4 | 22 December 2026 | Recorded owner authorisation to begin catalogue coding and the first Unspent-owned catalogue implementation. |
| 0.5 | 22 December 2026 | Recorded that live catalogue search is implemented against the Unspent catalogue. Alias matching remains deferred. |
