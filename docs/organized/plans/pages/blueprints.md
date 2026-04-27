# Blueprints Page Flow

Route: `/blueprints`

## Goal
Browse and filter blueprint cards. Keep the current layout and card density exactly the same.

## Screenshot
![Blueprints page screenshot](screenshots/blueprints.png)

## Layout Order
1. Breadcrumb
2. Header
3. Content area with sidebar and grid

## Header Details
- Breadcrumb shows `Home > Blueprints`.
- Header uses a soft green gradient background.
- Title is `Find Your Next Creation`.
- Subtitle includes the number of blueprints.
- Search field sits in the header and fills most of the width up to its max size.

## Sidebar Details
- Left sidebar stays sticky.
- Category filters appear first.
- Difficulty filters appear below them.
- Filter chips use the same TagChip style.

## Grid Details
- Result toolbar shows count plus sort selector.
- Cards appear in a responsive auto-fill grid.
- Empty state shows a centered message when nothing matches.

## Interaction Rules
- Search term comes from the query string and local state.
- Category and difficulty filters change the card list.
- Sort selector stays visible even if it is not fully wired.
- Blueprint cards navigate to the detail page.

## Visual Rules
- Preserve the same spacing between sidebar and grid.
- Preserve the 260px minimum card width.
- Keep the same green and white surface colors.
- Keep the sticky sidebar position.

## Rebuild Prompt
Rebuild the blueprints listing page with a breadcrumb, gradient header, sticky filter sidebar, and responsive card grid exactly matching the current layout. Preserve search, filter behavior, spacing, and the empty-state placement.
## Assets Imports
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





