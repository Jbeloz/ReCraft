# Home Page Flow

Route: `/`

## Goal
Landing page for the app. The UI should stay exactly as it is now: same section order, same visual spacing, same hero placement, and same overall look.

## Screenshot
![Home page screenshot](screenshots/home.png)

## Layout Order
1. Hero
2. Input / Search section
3. How It Works section
4. Featured Blueprints section
5. Community Gallery section
6. Testimonials section
7. CTA section
8. Footer

## Hero Details
- Full-width hero with `minHeight: calc(100vh - 58px)`.
- Background uses `/hero-recycled.jpg` with a soft green overlay fade.
- Left content sits in a translucent glass card.
- Tag badge appears above the title.
- Main title is large and bold: `Turn Trash Into Treasure`.
- Body copy explains scan or type materials for upcycling blueprints.
- Two CTA buttons stay in the hero: `Start Recrafting!` and `Browse Blueprints`.
- Buttons link to `/scan` and `/blueprints`.

## Other Sections
- Input section: two choice cards, type-in path and scan path.
- How It Works: three cards with numbered steps.
- Featured Blueprints: three featured blueprint cards in a responsive grid.
- Community Gallery: recent community posts in a grid.
- Testimonials: quote cards from users.
- CTA: dark full-width call to action with counts.
- Footer: four link columns and bottom legal row.

## Visual Rules
- Keep the same green eco palette.
- Keep rounded cards, subtle shadows, and the glassmorphic hero treatment.
- Keep section padding and grid spacing the same.
- Do not introduce new hero motion or extra decoration.

## Data / Behavior
- Fetch featured blueprints and recent posts on mount.
- Keep the mobile resize behavior.
- Keep the sections rendering in the same order.

## Rebuild Prompt
Rebuild the home page with the exact same section order, the same hero composition, the same call-to-action placement, and the same green glassmorphism styling. Keep the hero image as a recycled-items photo background and preserve all current spacing, button positions, and section flow.
## Assets Imports
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





