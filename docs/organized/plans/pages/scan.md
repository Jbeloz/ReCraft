# Scan Page Flow

Route: `/scan`

## Goal
Let the user either scan materials or type them in. Keep the two-panel layout exactly the same.

## Screenshot
![Scan page screenshot](screenshots/scan.png)

## Layout Order
1. Header
2. Left camera scan card
3. OR divider
4. Right type-in card

## Header Details
- Breadcrumb shows `Home > Scan Materials`.
- Title is `What do you have?`.
- Subtitle explains that materials can be scanned or typed.

## Camera Card Details
- Dashed viewfinder area on top.
- Animated scan line appears while scanning.
- Scanning log panel appears below the viewfinder.
- Scan button sits below the panel.
- Logs use a dark terminal-style look.

## Type-In Card Details
- Textarea for manual material entry.
- Suggested tag chips sit under the input.
- Find button is at the bottom of the card.

## Interaction Rules
- Camera scan starts the scan animation sequence.
- Material tags append to the typed input.
- Find button navigates to `/blueprints?q=...`.
- Log area scrolls to the latest item while scanning.

## Conditional States
- `scanning` shows the animated scan line and live log feed.
- `scanDone` shows the success confirmation that results were added.

## Visual Rules
- Keep the two-card layout with the center OR circle divider.
- Keep the dark terminal log panel and green accent colors.
- Keep the dashed viewfinder and the rounded panel styles.

## Rebuild Prompt
Rebuild the scan page with the same header, two-card split layout, animated scanner viewfinder, terminal-style detection log, tag suggestions, and bottom CTA. Preserve the exact spacing, colors, and interaction flow.
## Assets Imports
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





