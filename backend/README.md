# Backend Setup (Phase 4)

This folder now contains the FastAPI API layer used by frontend routes in Phase 4,
plus Supabase SQL setup files for auth/profile/data persistence.

## Run locally

1. `cd backend`
2. `python -m venv .venv`
3. `.venv\\Scripts\\Activate.ps1`
4. `pip install -r requirements.txt`
5. `uvicorn app.main:app --reload`

## Supabase setup

1. Open Supabase SQL Editor
2. Run `backend/supabase/schema.sql`
3. Run `backend/supabase/seed.sql`

Required frontend env vars:

- `REACT_APP_SUPABASE_URL`
- `REACT_APP_SUPABASE_ANON_KEY`
- `REACT_APP_API_BASE_URL` (example: `http://127.0.0.1:8000`)

## Endpoints

- `GET /health`
- `GET /api/v1/featured-blueprints`
- `GET /api/v1/blueprints`
- `GET /api/v1/blueprints/{blueprint_id}`
- `GET /api/v1/recent-posts`
- `GET /api/v1/gallery-posts`
- `GET /api/v1/gallery-posts/{post_id}`
