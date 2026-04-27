# Backend Skeleton (Phase 0)

This folder contains the minimal FastAPI skeleton required for Phase 0.

## Run locally

1. `cd backend`
2. `python -m venv .venv`
3. `.venv\\Scripts\\Activate.ps1`
4. `pip install -r requirements.txt`
5. `uvicorn app.main:app --reload`

## Endpoints

- `GET /health`
- `GET /api/v1/featured-blueprints`
