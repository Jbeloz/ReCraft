# Full App Flow

This is the master reference for the current UI. Use it when rebuilding the app later and keep the look, spacing, and section order the same unless you intentionally redesign it.

## Route Order
1. Home: `/`
2. Blueprints: `/blueprints`
3. Blueprint Detail: `/blueprint/:id`
4. Scan: `/scan`
5. Gallery: `/gallery`
6. Gallery Post: `/gallery/:id`
7. Auth: `/auth`
8. Profile: `/profile`
9. Settings: `/settings`

## Shared Visual Rules
- Keep the same eco-green palette and white surface cards.
- Keep the same rounded corners, shadows, and sticky layout behavior.
- Keep the same hero-first structure on the home page.
- Keep the same responsive grid behavior on listing pages.
- Keep the same form spacing and card paddings on utility pages.
- Keep the same motion and fade patterns where they already exist.

## Shared Data / Behavior Rules
- Keep the current route structure.
- Keep the same data-loading points and conditional states.
- Keep the same buttons, CTA destinations, and filter behavior.
- Preserve the same empty states, loading states, and completion states.

## Screenshot Gallery
- Home: [screenshots/home.png](screenshots/home.png)
- Blueprints: [screenshots/blueprints.png](screenshots/blueprints.png)
- Blueprint Detail: [screenshots/blueprint-detail.png](screenshots/blueprint-detail.png)
- Scan: [screenshots/scan.png](screenshots/scan.png)
- Gallery: [screenshots/gallery.png](screenshots/gallery.png)
- Gallery Post: [screenshots/gallery-post.png](screenshots/gallery-post.png)
- Auth: [screenshots/auth.png](screenshots/auth.png)
- Profile: [screenshots/profile.png](screenshots/profile.png)
- Settings: [screenshots/settings.png](screenshots/settings.png)

## Rebuild Prompt
Rebuild the app using the existing page docs as the source of truth. Preserve the current visual quality and user flow exactly: same layout order, same spacing, same component hierarchy, and the same page-by-page interactions.

## Pre-Rebuild Guide
Before implementation, follow docs/organized/plans/pre-rebuild-dynamic-guide.md for dynamic architecture planning, folder organization, migration phases, and guardrails.
## Assets Imports
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





