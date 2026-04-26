# Current Project Check (Pages + Screenshots)

## Purpose
This file captures what exists in the current project so we can keep the best ideas while building a cleaner and more modern v2.

## Page Docs Found
- docs/organized/prompt-review-pack/pages/index.md
- docs/organized/plans/flow.md
- docs/organized/prompt-review-pack/pages/home.md
- docs/organized/prompt-review-pack/pages/blueprints.md
- docs/organized/prompt-review-pack/pages/blueprint-detail.md
- docs/organized/prompt-review-pack/pages/scan.md
- docs/organized/prompt-review-pack/pages/gallery.md
- docs/organized/prompt-review-pack/pages/gallery-post.md
- docs/organized/prompt-review-pack/pages/auth.md
- docs/organized/prompt-review-pack/pages/profile.md
- docs/organized/prompt-review-pack/pages/settings.md

## Design System & Assets
- src/assets/colors/palette.js (color constants)
- src/assets/fonts/fonts.js (typography system)
- src/assets/icons/ (SVG icon library structure)
- src/assets/images/ (background and preview images)


## Screenshot Set Found
- docs/screenshots/home.png
- docs/screenshots/blueprints.png
- docs/screenshots/blueprint-detail.png
- docs/screenshots/scan.png
- docs/screenshots/gallery.png
- docs/screenshots/gallery-post.png
- docs/screenshots/auth.png
- docs/screenshots/profile.png
- docs/screenshots/settings.png

## Routes Covered
- /
- /blueprints
- /blueprint/:id
- /scan
- /gallery
- /gallery/:id
- /auth
- /profile
- /settings

## Keep These Ideas for v2
- Hero-first landing structure with clear CTAs.
- Material scan + manual input dual entry.
- Blueprint listing with filters and sorting.
- Step wizard flow on blueprint detail.
- Community gallery listing and story detail.
- Profile progress and settings customization.

## Modernization Targets for v2
- Simpler visual system with cleaner spacing.
- Consistent card and button rhythm across all pages.
- Better readability and typography scale.
- Lighter, more intentional motion.
- Strong mobile behavior and responsive consistency.

## Notes
- Keep the product idea and user flow.
- Modernize the UI language and interaction polish.
- Use docs/legacy/architecture.md and docs/organized/architecture/basic-documentation.md as planning base.

## Assets Imports
- Colors: `import { colors } from "src/assets/colors/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





