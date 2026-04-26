# Page Flow Docs

Use these files as prompt-ready references when you rebuild the UI later.

## Design System
Before building pages, reference the centralized design system:
- **Colors & Palette**: `assets/colors/palette.js`
- **Typography & Fonts**: `assets/fonts/fonts.js`
- **Icons**: `assets/icons/` (structure docs)
- **Images**: `assets/images/` (structure docs)

## Pages
- [Full App Flow](flow.md)
- [Home](home.md)
- [Blueprints](blueprints.md)
- [Blueprint Detail](blueprint-detail.md)
- [Scan](scan.md)
- [Gallery](gallery.md)
- [Gallery Post](gallery-post.md)
- [Auth](auth.md)
- [Profile](profile.md)
- [Settings](settings.md)

## Notes
- Keep the current layout order, spacing, and visual hierarchy exactly the same.
- Treat these docs as UI flow references only.
- Do not change the app while using these files later unless you intentionally rebuild it.
- Each page doc includes a screenshot of the current UI for visual reference.
## Assets Imports
- Colors: `import { colors } from "@/assets/colors/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "@/assets/fonts/fonts";`
- Images: `import heroImage from "@/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "@/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.
