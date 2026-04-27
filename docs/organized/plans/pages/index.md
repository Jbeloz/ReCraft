# Page Flow Docs

Use these files as prompt-ready references when you rebuild the UI later.

## Design System
Before building pages, reference the centralized design system:
- **Colors & Palette**: `src/assets/palette.js`
- **Typography & Fonts**: `src/assets/fonts.js`
- **Icons**: `src/assets/icons/` (structure docs)
- **Images**: `src/assets/images/` (structure docs)

## Pages
- [Full App Flow](app-flow.md)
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
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.






