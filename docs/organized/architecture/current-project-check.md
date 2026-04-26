# Current Project Check (Pages + Screenshots)

## Purpose
This file captures what exists in the current project so we can keep the best ideas while building a cleaner and more modern v2.

## Page Docs Found
- docs/pages/index.md
- docs/pages/flow.md
- docs/pages/home.md
- docs/pages/blueprints.md
- docs/pages/blueprint-detail.md
- docs/pages/scan.md
- docs/pages/gallery.md
- docs/pages/gallery-post.md
- docs/pages/auth.md
- docs/pages/profile.md
- docs/pages/settings.md

## Design System & Assets
- assets/colors/palette.js (color constants)
- assets/fonts/fonts.js (typography system)
- assets/icons/ (SVG icon library structure)
- assets/images/ (background and preview images)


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
- Use docs/legacy/architecture.md and docs/basic-documentation.md as planning base.

## Assets Imports
- Colors: `import { colors } from "@/assets/colors/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "@/assets/fonts/fonts";`
- Images: `import heroImage from "@/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "@/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.
