# Auth Page Flow

Route: `/auth`

## Goal
Provide sign in and sign up in a split-screen layout. Preserve the current card/panel balance and form behavior.

## Screenshot
![Auth page screenshot](screenshots/auth.png)

## Layout Order
1. Split container
2. Left auth card
3. Right promotional panel

## Auth Card Details
- Brand link at the top.
- Tagline under the brand.
- Sign In / Sign Up tabs.
- Form fields change based on the selected tab.
- Social login block sits below the form.
- Account switcher prompt is at the bottom.

## Auth Panel Details
- Full-height gradient panel on the right.
- Animated count-up headline.
- Short bullet list of app benefits.

## Interaction Rules
- Tabs switch between sign in and sign up.
- Sign up shows name and confirm password fields.
- Sign in shows the forgot password link.
- Submit logs the user in and navigates home.
- Logged-in users automatically redirect to `/`.

## Visual Rules
- Keep the 480px card width.
- Keep the dark green gradient on the promo panel.
- Keep the form spacing and rounded inputs.
- Keep the split layout and overflow handling the same.

## Rebuild Prompt
Rebuild the auth page with the same split layout, tabbed sign-in/sign-up card, social login block, and right-side promotional panel. Preserve the current spacing, typography, and redirect behavior exactly.
## Assets Imports
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





