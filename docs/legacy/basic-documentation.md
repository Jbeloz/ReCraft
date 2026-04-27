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
Keep the good parts of the current pages and screenshots, but simplify the new version.

- Pages docs live in `docs/pages/`
- Screenshots live in `docs/screenshots/`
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