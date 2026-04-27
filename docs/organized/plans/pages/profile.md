# Profile Page Flow

Route: `/profile`

## Goal
Show the current user profile, achievements, and recent builds. Keep the existing profile hierarchy and empty state.

## Screenshot
![Profile page screenshot](screenshots/profile.png)

## Layout Order
1. Breadcrumb
2. Profile hero header
3. Stats row and progress bar
4. Badges section
5. My Builds section

## Header Details
- Avatar initials in a circular gradient badge.
- Name, email, and level badge beside the avatar.
- Sign Out button on the right.

## Stats Section
- Eco-points, builds, gallery posts, and level values.
- Progress bar below the stat row.

## Badges Section
- Badge cards appear in a flexible wrap grid.
- Earned badges stay active.
- Locked badges look faded and show a lock marker.

## My Builds Section
- Cards show recent gallery posts.
- See all link goes to the gallery page.

## Conditional States
- If the user is missing, show the empty state with a sign-in CTA.
- Level and progress are calculated from ecoPoints.

## Visual Rules
- Keep the avatar gradient and soft white surfaces.
- Keep the border separators and 8vw page padding.
- Keep the profile cards and spacing exactly the same.

## Rebuild Prompt
Rebuild the profile page with the same breadcrumb, avatar hero, stats bar, badge grid, and My Builds preview. Preserve the empty state, sign-out action, and exact spacing.
## Assets Imports
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





