# Current Project Check (Pages + Screenshots)

## Purpose
This file captures what exists in the current project so we can keep the best ideas while building a cleaner and more modern v2.

## Page Docs Found
- docs/organized/plans/pages/index.md
- docs/organized/plans/flow.md
- docs/organized/plans/pages/home.md
- docs/organized/plans/pages/blueprints.md
- docs/organized/plans/pages/blueprint-detail.md
- docs/organized/plans/pages/scan.md
- docs/organized/plans/pages/gallery.md
- docs/organized/plans/pages/gallery-post.md
- docs/organized/plans/pages/auth.md
- docs/organized/plans/pages/profile.md
- docs/organized/plans/pages/settings.md

## Design System & Assets
- src/assets/palette.js (color constants)
- src/assets/fonts.js (typography system)
- src/assets/icons/ (SVG icon library structure)
- src/assets/images/ (background and preview images)


## Screenshot Set Found
- Screenshot files are currently not present in this workspace.
- Target path for future capture: docs/organized/plans/pages/screenshots/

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
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





