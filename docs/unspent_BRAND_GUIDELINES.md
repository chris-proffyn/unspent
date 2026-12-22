# Unspent Brand Guidelines

**Version:** 0.5  
**Date:** 22 December 2026  
**Status:** Working baseline. Brand name, tagline, palette, logo concept and logo artwork agreed. Personality and application UI typography remain proposed. Tagline punctuation updated to the owner-approved question form on 22 December 2026. Logo artwork in `packages/ui/assets/unspent-logo-assets` approved by the product owner on 22 December 2026.

## 1. Brand identity

| Element | Definition | Status |
|---|---|---|
| Product name | Unspent | Agreed |
| Tagline | Didn't spend it? See it, Save it. | Agreed |
| Logo | The classic pocket (concept A): a rounded U containing two coins | Artwork approved |
| Primary colour | Jade | Agreed |
| Secondary colour | Lime | Agreed |
| Wordmark | `unspent` in lowercase, Nunito Bold in the approved logo artwork | Approved for logo use |
| Brand personality | Positive, empowering, approachable, trustworthy, quietly playful | Proposed |

### Purpose

Unspent helps people turn everyday spending decisions into meaningful savings. It makes the money people choose not to spend visible and helps them work towards the things they care about.

### Tagline

> Didn't spend it? See it, Save it.

Use this exact wording, punctuation and capitalisation for the primary tagline.

The three parts express the product journey:

1. **Didn't spend it?** recognise a conscious spending decision.
2. **See it:** record and visualise the amount not spent.
3. **Save it:** allocate it towards a goal. In V2, where Plus is available and a transfer succeeds, money may also be moved between existing accounts.

The tagline is an invitation, not a claim that every recorded amount has already been transferred or saved in a bank account.

## 2. Brand personality (proposed)

Unspent should feel like an encouraging companion that celebrates small choices, rather than a bank, a restrictive budgeting tool or a financial adviser.

| Trait | What it means for the product | Avoid |
|---|---|---|
| Positive | Celebrate what users have achieved, however small. | Guilt, shame, failure language or judging purchases. |
| Empowering | Help users see their choices and choose their own goals; leave control with the user. | Prescriptive advice, pressure or financial moralising. |
| Approachable | Use plain, friendly language, clear visuals and familiar everyday examples. | Banking jargon, complicated instructions or a clinical tone. |
| Trustworthy | Distinguish recorded unspent amounts, allocations and, in V2, confirmed bank transfers. Be clear about costs, permissions and status. | Overpromising, ambiguous financial claims or implying that recorded amounts are held by Unspent. |
| Quietly playful | Make small wins visible and satisfying through simple, restrained celebrations. | Childish visuals, noisy gamification, addictive streak mechanics or excessive celebration. |

### Emotional experience

Users should feel encouraged, in control, capable and proud of progress. The experience should not make people feel that spending is inherently wrong. Essential purchases and circumstances vary; users decide what constitutes an intentional saving for themselves.

### Positioning

- Focus on what was not spent, rather than analysing or judging everything that was spent.
- Make small, positive choices tangible.
- Support progress towards personal goals, not deprivation for its own sake.
- Present Unspent as a savings companion, not a bank or a provider that holds customer funds.

## 3. Tone of voice (proposed)

- Warm, clear, positive and concise.
- Speak directly to the user using everyday language and active verbs.
- Use sentence case for ordinary UI text; the tagline retains its agreed capitalisation.
- Use UK English in the initial UK product.
- Recognise progress without implying users must always avoid spending.
- Prefer factual, calm language for payments, security, subscription costs, errors and permissions.

| Context | Example to use | Avoid |
|---|---|---|
| Record an avoided purchase | "What didn't you spend today?" | "What unnecessary purchases did you avoid?" |
| Confirm a recorded amount | "£3.20 recorded. Nice work!" | "£3.20 in your bank!" when no transfer has been confirmed. |
| Recurring prompt | "Did you skip your usual coffee today?" | "Don't break your streak." |
| Savings goal | "You're another £5 closer to your holiday." | "You must save more." |
| Bank transfer succeeded (V2) | "£5 transferred to your savings account." | "We have saved your money for you." |
| Transfer failed (V2) | "Your transfer didn't go through. Your recorded amount is still here." | "Oops! Something went wrong." with no explanation. |

Copy must reflect actual system states and must not suggest that money has been transferred or is held when it has not. Positive reinforcement must not encourage foregoing essential food, healthcare or other necessary spending.

## 4. Colour palette (agreed)

| Colour | Hex | Brand role | Recommended use |
|---|---|---|---|
| Jade | `#168667` | Primary | Main brand mark, primary brand accents, key actions where contrast permits. |
| Lime | `#D5F477` | Secondary | Coin accents, progress or celebratory highlights and selected brand backgrounds. |
| Forest | `#203A34` | Dark brand neutral | Wordmark, dark brand backgrounds, high-contrast text on light brand surfaces. |
| Off-white | `#F7F5EF` | Light brand neutral | Warm brand presentation backgrounds and supporting marketing surfaces. |

White (`#FFFFFF`) may be used as a supporting neutral for reversed-out artwork and contrast; it is not an additional brand accent.

### Colour usage

- Use Jade as the dominant brand accent and Lime sparingly as an energetic highlight.
- Pair Lime with Forest for clear, high-contrast communication.
- Use Forest for dark text on Off-white or white.
- Do not use Lime as small text on white or as the only visual indicator of status.
- Do not interpret brand colours as replacements for the shared RSD semantic palette (success, warning, error, information).
- Use a label, shape or icon alongside colour for meaning and states.

### Contrast checks

Calculated contrast ratios for selected palette pairings:

| Foreground | Background | Ratio | Guidance |
|---|---|---:|---|
| White | Jade | 4.53:1 | Meets the 4.5:1 normal-text threshold; verify actual implementation. |
| Jade | Off-white | 4.15:1 | Avoid for normal-sized text. |
| Forest | Lime | 9.93:1 | Suitable for text. |
| Forest | Off-white | 11.22:1 | Suitable for text. |
| Forest | White | 12.24:1 | Suitable for text. |
| Lime | White | 1.23:1 | Not suitable for text or essential standalone indicators. |

Target WCAG 2.1 AA, in accordance with the RSD UX Design Framework. Check actual component states, text sizes, opacity, focus indicators, contrast and accessibility before release.

### Brand tokens

The following are proposed implementation names for the agreed colours, not changes to the underlying RSD token structure.

```css
--brand-primary: #168667;
--brand-secondary: #D5F477;
--brand-dark: #203A34;
--brand-light: #F7F5EF;
```

Map these to the shared design system rather than hard-coding colour values throughout the application.

## 5. Logo

### Selected concept: A, the classic pocket

A rounded capital U forms an open pocket. Two circular coins sit inside the U at different heights, conveying money retained through small everyday decisions.

The mark should be:
- Simple, memorable and recognisable at small sizes.
- Friendly and rounded, with clear geometric proportions.
- Currency-independent: no specific currency symbols required.
- Distinct in a single colour, as well as in the full brand palette.

### Approved treatments

- Standalone mark in Jade.
- Horizontal lockup: Jade mark with Forest lowercase wordmark on a light background.
- Reversed lockup on Forest: Lime mark with white wordmark.
- Mobile app icon: Jade rounded-square background with white pocket and Lime coins.
- Monochrome versions for settings where colour reproduction is limited.

### Logo governance

- The product owner approved the logo artwork in `packages/ui/assets/unspent-logo-assets` on 22 December 2026.
- Canonical masters are the SVG, PNG, app-icon, favicon and print files in that pack.
- Clear-space and minimum-size guidance in the asset pack should still be checked on real application screens.
- Do not distort, rotate, stretch, add effects or introduce unapproved colours.
- The approved tagline is "Didn't spend it? See it, Save it." The exported tagline lockups still show the earlier comma punctuation and must be updated before those lockups are used.

## 6. Typography

The approved logo wordmark uses Nunito Bold, lowercase, converted to vector outlines in the logo artwork. The logo tagline lockups use Nunito Regular outlines.

For the application interface, retain the shared RSD typography scale and approved font-family tokens. Any additional font or typographic customisation requires explicit approval and should be accessible, legible and appropriately licensed.

## 7. Visual and interaction style (proposed)

- Mobile-first and easy to scan.
- Use simple, recognisable imagery for everyday items such as coffee, travel and other discretionary purchases.
- Keep layouts spacious and make the core task obvious.
- Use restrained motion to acknowledge progress, with reduced-motion support.
- Celebrate achieved goals proportionately; keep transactional and security screens calm and clear.
- Use inclusive imagery that reflects different lifestyles and budgets.

## 8. Relationship to foundational RSD documents

This is the product-specific brand reference. It complements, and does not replace, `RSD_UX_DESIGN_FRAMEWORK.md` in the foundational documentation bundle.

The framework permits custom primary and secondary colours, logo, product name and optional welcome message. Its neutral and semantic UI colour palettes, typography and spacing scales, and core component layouts remain fixed. Forest and Off-white are agreed brand presentation colours; applying them to shared neutral UI tokens would be a deliberate exception requiring explicit approval.

The product description establishes Unspent's mission and positioning. The brand guidelines are the source of truth for the specific brand decisions recorded here.

## 9. Open decisions

- Confirm or refine the proposed brand personality and tone of voice.
- Update the approved tagline lockups so they use "Didn't spend it? See it, Save it."
- Validate clear space, minimum sizes, brand token mapping and accessibility in real components.

## 10. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Recorded agreed tagline, palette and classic pocket concept; added proposed brand personality, tone of voice and design guidance. |
| 0.2 | 22 December 2026 | Owner confirmed the tagline punctuation as "Didn't spend it? See it, Save it." Personality, wordmark typography and final artwork remain proposed or pending. |
| 0.3 | 22 December 2026 | Owner approved the logo artwork pack. Logo wordmark recorded as Nunito Bold outlines. Tagline lockups still need the approved question-mark punctuation. Personality and application UI typography remain proposed. |
| 0.4 | 22 December 2026 | Updated the Save it journey so V1 allocates to a goal. Bank transfers are described as a V2 capability. |
| 0.5 | 22 December 2026 | Marked bank-transfer copy examples and the trustworthy distinction of confirmed transfers as V2. |
