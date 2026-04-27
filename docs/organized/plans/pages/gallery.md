# Gallery Page Flow

Route: `/gallery`

## Goal
Show the community gallery listing with filters and summary stats. Preserve the current centered hero and card grid look.

## Screenshot
![Gallery page screenshot](screenshots/gallery.png)

## Layout Order
1. Breadcrumb
2. Header hero
3. Stats bar
4. Filter row
5. Card grid

## Header Details
- Breadcrumb shows `Home > Community Gallery`.
- Header is centered with a small badge, title, subtitle, and a CTA button.
- CTA button links to `/scan`.

## Stats Section
- Horizontal stats bar appears below the header.
- Keeps three stat blocks with separators between them.

## Filter Row
- Filter chips are horizontal and scrollable if needed.
- Active filter state changes the visible cards.

## Grid Details
- Cards appear in a responsive auto-fill grid.
- Each card represents one community post.
- Cards use the same card styling as the rest of the app.

## Interaction Rules
- Filter chips change the active category.
- Data is fetched on mount.
- Clicking a card navigates to the gallery post detail page.

## Visual Rules
- Keep the centered header spacing.
- Keep the filter row horizontal.
- Keep the grid width and card spacing exactly the same.

## Rebuild Prompt
Rebuild the community gallery page with the same breadcrumb, centered hero, stats bar, horizontal filter chips, and responsive card grid. Preserve the current spacing, active filter behavior, and CTA placement.
## Assets Imports
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





