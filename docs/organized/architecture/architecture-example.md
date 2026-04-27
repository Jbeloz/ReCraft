# Simple Architecture Example (Template)

## What Are You Building?
Describe your app in 1-2 sentences.

Example:
- A web app that helps users complete a specific task.
- Main value: faster workflow and easier tracking.

## Simple Project Structure


```text
your-app/
  frontend/
    src/
      pages/
      components/
      api/
      context/
    assets/
      colors/
      fonts/
      icons/
      images/
  backend/
    app/
      routes/
      services/
      models/
  docs/
    architecture.md
  README.md
```

## Design System (Recommended)
For consistency across components, create a centralized design system in the `src/assets/` folder:

- **Colors** (`src/assets/palette.js`): Color constants and palettes
- **Typography** (`src/assets/fonts.js`): Font families, sizes, weights, and presets
- **Icons** (`src/assets/icons/`): Organized SVG icons (ui, action, social, status, etc.)
- **Images** (`src/assets/images/`): Backgrounds, illustrations, card images

This ensures:
- Single source of truth for all design tokens
- Easy theme switching (light/dark mode)
- Consistent typography and spacing across all pages
- Scalable icon management

## Step-by-Step Plan
1. Define the MVP (3-5 must-have features only).
2. Build frontend pages and navigation.
3. Build backend routes for core actions.
4. Connect frontend and backend with API calls.
5. Add authentication and protected actions.
6. Add validation, loading states, and error states.
7. Test full flow and deploy.

## Code Understanding Rules (Inline Styling)
Use this if your project uses React inline styles.

- Write styles as JavaScript objects: `style={{ ... }}`.
- Use camelCase properties (`backgroundColor`, `fontSize`).
- Use conditional styles with ternary/state.
- Keep reusable style objects near each component.
- Use shared components with props for repeated UI.

Reference for your team:
- inline_styling_reference.md

## After MVP
- Improve visual polish and responsive behavior.
- Add search/filter/sort enhancements.
- Add tests and analytics.
- Add role-based permissions if needed.
## Assets Imports
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





