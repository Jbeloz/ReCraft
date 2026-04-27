# Settings Page Flow

Route: `/settings`

## Goal
Let the user update account details, appearance, and notification preferences. Keep the current card-based settings layout.

## Screenshot
![Settings page screenshot](screenshots/settings.png)

## Layout Order
1. Breadcrumb
2. Title and description
3. Account section
4. Appearance section
5. Notifications section
6. Save button and status feedback

## Account Section
- Display name input.
- Email input.
- Password action button.

## Appearance Section
- Dark mode toggle.
- Theme picker cards for Light, Sage, Dusk, Sepia, Dark, and Midnight.
- Selected theme shows a checked state and border highlight.

## Notifications Section
- Blueprint updates toggle.
- Comments and replies toggle.
- Newsletter toggle.

## Interaction Rules
- Inputs update local state.
- Toggles animate with the small circular knob.
- Theme cards call `setTheme()` immediately.
- Save button shows a temporary success message.

## Visual Rules
- Keep the 760px max width and centered layout.
- Keep each section in a white card with dividers between rows.
- Keep the motion toggle animation and theme preview cards.

## Rebuild Prompt
Rebuild the settings page with the same breadcrumb, stacked setting cards, toggle controls, theme selector, and save feedback state. Preserve the current spacing, row dividers, and all theme-preview visuals exactly.
## Assets Imports
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





