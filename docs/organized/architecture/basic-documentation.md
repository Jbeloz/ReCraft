# ReCraft Project Blueprint

## What Are You Building?
ReCraft is a React-based web app that helps users detect household materials and find DIY/upcycling blueprint ideas.

## Goal
Build a simple, modern, beginner-friendly version of the app first, then improve it later without changing the core flow.

## Core Features
- Webcam or camera detection of materials using YOLOv8
- Automatic search and matching of DIY blueprints from multiple sources
- Step-by-step instructions viewer for each project
- Material-based filtering and smart recommendations
- Community gallery for sharing finished projects

## Tech Stack
- Frontend: React
- Backend: Python (FastAPI)
- AI / Computer Vision: YOLOv8 + OpenCV
- Database and Auth: Supabase (PostgreSQL)

## Current Project Check
Keep the good parts of the current pages and screenshots, but simplify the new version. The project includes a centralized design system in the `src/assets/` folder.
- Pages docs live in `docs/organized/plans/pages/`
- Screenshots target path is `docs/organized/plans/pages/screenshots/`
- Asset system lives in `src/assets/` (colors, fonts, icons, images)
- Current route set:
	- `/`
	- `/blueprints`
	- `/blueprint/:id`
	- `/scan`
	- `/gallery`
	- `/gallery/:id`
	- `/auth`
	- `/profile`
	- `/settings`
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
	docs/
		basic-documentation.md
		copilot-guide.md
		pages/
		screenshots/
```

## Design System & Assets
The project uses a centralized design system located in the `src/assets/` folder:

**Colors** (`src/assets/palette.js`)
- Eco-green color theme with primary green (#2f7a57)
- Semantic colors for UI states and elements
- Import with: `import { colors } from "src/assets/palette"`

**Typography** (`src/assets/fonts.js`)
- Poppins font family for modern, clean appearance
- Predefined font sizes, weights, and line heights
- Ready-to-use typography presets (heroTitle, pageTitle, bodyText, etc.)
- Import with: `import { fonts, fontSizes, typographyPresets } from "src/assets/fonts"`

**Icons** (`src/assets/icons/`)
- SVG icons organized by category (ui, action, social, status, material)
- Scalable and optimized for web
- See `src/assets/icons/README.md` for guidelines

**Images** (`src/assets/images/`)
- Background images, illustrations, and card preview images
- Includes hero-recycled.jpg for home page hero section
- See `src/assets/images/README.md` for structure and guidelines

The assets folder is intentionally lightweight and documented inline in the folder-specific README files.

## Step-by-Step Build Plan
1. Set up the React frontend structure.
2. Build the FastAPI backend routes.
3. Add Supabase Auth and database tables.
4. Connect scan input to YOLOv8 detection.
5. Match detected materials to blueprint results.
6. Build the step-by-step blueprint page.
7. Add gallery posting and viewing.
8. Add loading, empty, and error states.

## Simplified Modern Direction
- Keep the same product idea and flow.
- Use cleaner spacing and simpler card layouts.
- Make the UI more modern and acceptable for current web standards.
- Keep the pages readable and easy to rebuild.

## Next Improvement Ideas
- Better mobile layout
- Cleaner component reuse
- Better search and recommendation logic
- Stronger loading and error states
## Assets Imports
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





