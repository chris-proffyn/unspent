# Unspent logo assets

**Version:** 0.1  
**Date:** 22 December 2026  
**Status:** Product owner approved this artwork pack on 22 December 2026. The approved product tagline is "Didn't spend it? See it, Save it." The exported tagline lockups still use the earlier comma punctuation and must be updated before use.

## 1. Identity

The master symbol is the classic pocket: a rounded U with two individually recognisable, staggered circular coins. It is currency-independent.

- Jade: `#168667`
- Lime: `#D5F477`
- Forest: `#203A34`
- Off-white: `#F7F5EF`
- Reversed supporting white: `#FFFFFF`
- Black and white are standalone monochrome treatments.

The wordmark uses Nunito Bold, lowercase, with adjusted letter spacing. The tagline uses Nunito Regular. All logo wordmarks and taglines have been converted to vector outlines, so the logo does not require any installed or bundled font. The actual product UI typeface is not changed by this asset pack.

Approved tagline: **Didn't spend it? See it, Save it.**

The exported tagline lockups in this pack still use the earlier punctuation, "Didn't spend it, See it, Save it." Update those lockups before using them.

See `docs/unspent_BRAND_GUIDELINES.md` in the project for the authoritative brand decisions and constraints.

## 2. Which files to use

| Use case | Recommended source |
|---|---|
| Default app/web header on a light background | `svg/unspent_logo_horizontal_primary.svg` |
| Dark background header | `svg/unspent_logo_horizontal_reversed.svg` |
| Forest branded panel with its own background | `svg/unspent_logo_horizontal_on_forest.svg` |
| Off-white branded panel with its own background | `svg/unspent_logo_horizontal_on_offwhite.svg` |
| Compact standalone mark on light | `svg/unspent_mark_jade.svg` |
| Compact monochrome mark | `svg/unspent_mark_black.svg` or `svg/unspent_mark_white.svg` |
| Vertically centred brand area or splash illustration | `svg/unspent_logo_stacked_primary.svg` |
| Marketing logo with the agreed tagline | `svg/unspent_logo_tagline_primary.svg` |
| Rounded app icon depiction in marketing | `svg/unspent_app_icon_rounded.svg` |
| iOS opaque app icon master | `app/ios/unspent_app_icon_1024.png` |
| Android adaptive icon design layers | `app/android/unspent_adaptive_foreground.svg`, `unspent_adaptive_background.svg`, `unspent_adaptive_monochrome.svg` |
| Android raster adaptive icon design layers | Same filenames ending in `_432.png` |
| Android legacy launcher source images | `app/android/unspent_launcher_{48,72,96,144,192,512}.png` |
| Web favicon | `web/unspent_favicon.svg` or `web/unspent_favicon.ico` |
| Apple web touch icon | `web/unspent_apple_touch_icon_180.png` |
| Web application icons | `web/unspent_web_icon_192.png` and `web/unspent_web_icon_512.png` |
| Web maskable application icons | `web/unspent_maskable_192.png` and `web/unspent_maskable_512.png` |
| Print or vector exchange | Relevant PDF under `print/` or SVG under `svg/` |

The Android design-layer SVGs are artwork, not native Android VectorDrawable XML. Platform integration (resource filenames, asset catalogs, density mappings, adaptive icon configuration, manifests and masks) must be handled and validated by the chosen project framework/build tooling. The iOS master is a 1024 × 1024 opaque RGB PNG without baked-in rounded corners. Neither this pack nor its individual source images represent a complete tested platform asset catalog.

## 3. Asset organisation

- `svg/` — scalable master marks, horizontal, stacked and tagline lockups, brand and monochrome treatments.
- `png/` — raster exports with alpha for transparent variants; explicit opaque-background variants are also included.
- `app/ios/` — square app icon SVG and PNG masters; opaque RGB raster exports.
- `app/android/` — adaptive foreground, background, monochrome design layers and raster launcher exports.
- `web/` — SVG favicon, multi-size ICO, 16/32/48 PNG favicon exports, touch icon and 192/512 web/maskable icon sources.
- `print/` — vector RGB PDF exports, including monochrome and tagline variants. Colour-managed CMYK/spot-colour print workflows need printer-specific conversion; white artwork requires an appropriate dark substrate/background.
- `licenses/` — original Nunito SIL Open Font License for reference and attribution. No font binaries are distributed.
- `unspent_LOGO_PREVIEW.png` — overview of the finished artwork variants.

Widths in horizontal/stacked PNG filenames (`1024w`, etc.) are in pixels; aspect ratios are preserved. Square raster assets use the pixel dimension in their filename.

## 4. Recommended project integration

Keep one canonical copy of the shared brand SVGs and other assets in the approved shared UI/assets location in the RSD repository (e.g. `packages/ui/assets/brand/`, subject to the actual project structure). Map app and web-specific icon resources from these masters through the selected platform build workflow. Do not create competing logo systems or hard-code colour values across individual UI screens.

Use the primary horizontal vector logo in ordinary brand areas, the standalone mark in compact positions, and the tagline lockup only in sufficiently spacious contexts. Do not add a tagline to favicons, tiny controls or launcher icons.

## 5. Proposed clear space and minimum sizes

- Preserve clear space of at least one small coin diameter around the visible artwork when placing it in a layout. Built-in transparent margins are not a substitute for surrounding layout space.
- Standalone mark: recommend 24 px or greater for ordinary UI use. Purpose-built 16 px favicon is included for browser tabs.
- Horizontal wordmark: recommend at least 144 px total displayed width.
- Tagline lockup: recommend at least 400 px total displayed width, and verify text legibility in the actual context.
- Use the reversed or monochrome white asset on an appropriate dark backdrop. Transparent black and Forest versions are intended for light backgrounds.
- Never stretch, rotate, add outlines/effects, recolour or alter the spacing between symbol and wordmark.

These minimum sizes and exclusion-space rules are proposed design guidance. Validate in actual application screens and approve as part of the brand guidelines.

## 6. Validation

The assets have been exported from a single geometric source, using outlined lettering and the agreed palette. SVGs have been parsed, PNGs checked for readability and alpha characteristics, the multi-resolution ICO inspected, and the 16/24/32 px variants and visual proof reviewed. Vector PDFs have been rendered for inspection.

Platform app launches, OS masks, production builds and printer-specific output have not been tested. Trademark clearance has not been performed. The product owner approved the artwork on 22 December 2026.

## 7. Typeface acknowledgement

Nunito is designed by the Nunito Project Authors and licensed under the SIL Open Font License, Version 1.1. The font's accompanying license is included in `licenses/Nunito_OFL.txt`. Lettering in these assets is outlined vector artwork; no font installation is necessary.
