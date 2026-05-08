# Backend Setup (Phase 4)

This folder contains the FastAPI API layer for ReCraft's Blueprint Finder MVP,
plus Supabase SQL setup and a seed importer for blueprint metadata.

## Run locally

1. `cd backend`
2. `python -m venv .venv`
3. `.venv\\Scripts\\Activate.ps1`
4. `pip install -r requirements.txt`
5. `uvicorn app.main:app --reload`

## Supabase setup

1. Open Supabase SQL Editor
2. Run `backend/supabase/schema.sql`
3. Run `backend/supabase/seed.sql` for the current seed instructions
4. Import blueprint metadata with `python scripts/import_blueprints.py`

Required frontend env vars:

- `REACT_APP_SUPABASE_URL`
- `REACT_APP_SUPABASE_ANON_KEY`
- `REACT_APP_API_BASE_URL` (example: `http://127.0.0.1:8000`)

Required backend import env vars:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

## Endpoints

- `GET /health`
- `GET /api/v1/featured-blueprints`
- `GET /api/v1/blueprints`
- `GET /api/v1/blueprints?q=planter&materials=cardboard,glass&category=Gardening&difficulty=Easy&source=Instructables&timeMax=60&sort=quickest`
- `GET /api/v1/blueprints/{blueprint_id}`
- `GET /api/v1/recent-posts`
- `GET /api/v1/gallery-posts`
- `GET /api/v1/gallery-posts/{post_id}`
- `POST /api/v1/scan` (multipart image upload; returns fallback material detections until YOLO/OpenCV is wired)
