# ReCraft Architecture (Simple v2 Plan)

## What Are You Building?
ReCraft is a React web app that detects household materials and finds matching DIY/upcycling blueprints.

Core idea:
- Detect materials from webcam/camera using YOLOv8.
- Search and match blueprint ideas from multiple sources.
- Show step-by-step project instructions.
- Provide material-based filters and smart recommendations.
- Let users share results in a community gallery.

## Tech Stack
- Frontend: React
- Backend: Python (FastAPI)
- AI/Computer Vision: YOLOv8 + OpenCV
- Database and Auth: Supabase (PostgreSQL + Auth)

## Simple Project Structure


```text
recraft/
  frontend/
    src/
      pages/
      components/
      api/
      context/
    assets/
      colors/
        palette.js
      fonts/
        fonts.js
      icons/
      images/
  backend/
    app/
      routes/
      services/
      models/
      main.py
  docs/
    basic-documentation.md
    pages/
    screenshots/
```

## Design System (Assets)
All colors, typography, icons, and images are centralized in the `src/assets/` folder for consistent, maintainable design:

- **Colors** (`src/assets/palette.js`): Eco-green theme with semantic color constants
- **Typography** (`src/assets/fonts.js`): Poppins font with predefined sizes, weights, and presets
- **Icons** (`src/assets/icons/`): SVG icons organized by category (ui, action, social, status, material)
- **Images** (`src/assets/images/`): Backgrounds, illustrations, and preview images

The assets folder is intentionally lightweight and documented inline in the folder-specific README files.

## Step-by-Step Plan
1. Build core frontend pages: Home, Scan, Blueprints, Detail, Gallery, Auth.
2. Build FastAPI routes: scan, blueprints, gallery, auth.
3. Set up Supabase Auth and database tables.
4. Connect scan input to YOLOv8 detection service.
5. Match detected materials to blueprint recommendations.
6. Build clean step-by-step blueprint detail viewer.
7. Add gallery posting/viewing flow.
8. Add loading/error states and deploy MVP.

## Code Understanding Rules (Inline Styling)
Because this app uses inline styles in React, keep these rules in every new feature:

- Use style objects, not CSS strings.
- Use camelCase style keys.
- Use props/state for dynamic styles.
- Reuse style objects and shared components.
- Keep component logic and styles readable for beginners.

Reference:
- inline_styling_reference.md

## Current Project Check (Old Work)
Your existing app already documents all major pages and screenshots:

- Pages docs: docs/organized/plans/pages/*.md
- Screenshot set target: docs/organized/plans/pages/screenshots/*.png
- Master flow: docs/organized/plans/flow.md

Current routes covered by docs and screenshots:
- /
- /blueprints
- /blueprint/:id
- /scan
- /gallery
- /gallery/:id
- /auth
- /profile
- /settings

## v2 Design Direction (Simplified and Modern)
Keep the same product idea, but update the presentation:

- Cleaner spacing and stronger visual hierarchy.
- Fewer visual effects, more purposeful motion.
- Better card consistency across all pages.
- Stronger mobile-first layouts and readable typography.
- More realistic CTA behavior and form UX.

This keeps your old idea and flow, but modernizes how it looks and feels.

## Assets Imports
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





