# Unspent Brand Guidelines

**Version:** 0.1  
**Date:** 22 December 2026  
**Status:** Working baseline. Brand name, tagline, palette and logo concept agreed; personality, typography and final artwork proposed or pending approval.

## 1. Brand identity

| Element | Definition | Status |
|---|---|---|
| Product name | Unspent | Agreed |
| Tagline | Didn't spend it, See it, Save it. | Agreed |
| Logo | The classic pocket (concept A): a rounded U containing two coins | Concept agreed; artwork pending |
| Primary colour | Jade | Agreed |
| Secondary colour | Lime | Agreed |
| Wordmark | `unspent` in lowercase | Proposed |
| Brand personality | Positive, empowering, approachable, trustworthy, quietly playful | Proposed |

### Purpose

Unspent helps people turn everyday spending decisions into meaningful savings. It makes the money people choose not to spend visible and helps them work towards the things they care about.

### Tagline

> Didn't spend it, See it, Save it.

Use this exact wording, punctuation and capitalisation for the primary tagline.

The three parts express the product journey:

1. **Didn't spend it:** recognise a conscious spending decision.
2. **See it:** record and visualise the amount not spent.
3. **Save it:** allocate it towards a goal or transfer money between existing accounts, where the relevant feature is available and the transfer succeeds.

The tagline is an invitation, not a claim that every recorded amount has already been transferred or saved in a bank account.

## 2. Brand personality (proposed)

Unspent should feel like an encouraging companion that celebrates small choices, rather than a bank, a restrictive budgeting tool or a financial adviser.

| Trait | What it means for the product | Avoid |
|---|---|---|
| Positive | Celebrate what users have achieved, however small. | Guilt, shame, failure language or judging purchases. |
| Empowering | Help users see their choices and choose their own goals; leave control with the user. | Prescriptive advice, pressure or financial moralising. |
| Approachable | Use plain, friendly language, clear visuals and familiar everyday examples. | Banking jargon, complicated instructions or a clinical tone. |
| Trustworthy | Distinguish recorded unspent amounts, allocations and confirmed bank transfers. Be clear about costs, permissions and status. | Overpromising, ambiguous financial claims or implying that recorded amounts are held by Unspent. |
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
| Bank transfer succeeded | "£5 transferred to your savings account." | "We have saved your money for you." |
| Transfer failed | "Your transfer didn't go through. Your recorded amount is still here." | "Oops! Something went wrong." with no explanation. |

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

### Proposed treatments

- Standalone mark in Jade.
- Horizontal lockup: Jade mark with Forest lowercase wordmark on a light background.
- Reversed lockup on Forest: light or Lime mark with white wordmark, subject to final artwork decisions.
- Mobile app icon: Jade rounded-square background with white pocket and Lime coins.
- Monochrome versions for settings where colour reproduction is limited.

### Logo governance

- The concept is agreed, but final vector artwork, exact geometry, clear-space rules and minimum reproduction sizes are not yet approved.
- Validate the mark at small mobile and web icon sizes, including 24 px, before finalisation.
- Do not distort, rotate, stretch, add effects or introduce unapproved colours.
- Produce master SVGs and platform-specific icon exports when the final logo is approved.

## 6. Typography (proposed)

The wordmark should use a modern, rounded sans-serif style in lowercase, to support an approachable and contemporary identity. The exact typeface and artwork remain open.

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
- Approve the final vector logo and app icon artwork.
- Confirm the wordmark typography and any font licensing.
- Finalise approved logo variants, exclusion zone and minimum sizes.
- Validate brand token mapping and accessibility in real components.

## 10. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Recorded agreed tagline, palette and classic pocket concept; added proposed brand personality, tone of voice and design guidance. |
