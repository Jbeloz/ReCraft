# ReCraft Architecture

## Product Direction
ReCraft is a Blueprint Finder for DIY and upcycling ideas. Users enter materials or project terms, compare curated blueprint metadata, and open the original tutorial source for full instructions.

The MVP priority is discovery:
- Search by material or project idea.
- Compare blueprint summaries, tools, difficulty, source, and time.
- Link out to original tutorials for external entries.
- Keep gallery/community available, but secondary.
- Keep YOLO/OpenCV deferred and use lightweight fallback scan behavior for now.

## Stack
- Frontend: React with React Router.
- Backend: FastAPI.
- Database/Auth: Supabase PostgreSQL + Supabase Auth.
- AI/CV: YOLOv8 + OpenCV planned later; not installed in the Blueprint Finder redesign slice.

## Routes
- `/`: search-first landing page with material chips and scan fallback path.
- `/scan`: lightweight material input/image fallback scan flow, routing to `/blueprints?materials=...`.
- `/blueprints`: core Blueprint Finder with query, material, category, difficulty, source, max-time, and sort controls.
- `/blueprint/:id`: source-aware detail page with ReCraft summary, metadata, safety notes, related items, attribution, and external source CTA.
- `/gallery`, `/gallery/:id`, `/auth`, `/profile`, `/settings`: retained but not the main MVP focus.

## Blueprint Data Contract
Blueprint records support:
- `id`
- `title`
- `category`
- `difficulty`
- `materials`
- `tools`
- `tags`
- `estimated_time_minutes`
- `safety_notes`
- `source_name`
- `source_url`
- `source_license`
- `thumbnail_url`
- `summary`
- `instructions_mode`
- `steps`

External online entries use `instructions_mode = "external_link"` and must not store copied tutorial steps. Native ReCraft entries may use `instructions_mode = "native"` and local `steps`.

## Backend Interfaces
- `GET /health`
- `GET /api/v1/featured-blueprints`
- `GET /api/v1/blueprints?q=&materials=&category=&difficulty=&source=&timeMax=&sort=`
- `GET /api/v1/blueprints/{id}`
- `POST /api/v1/scan`
- Existing gallery endpoints remain available for the secondary community flow.

The backend reads Supabase when backend Supabase environment variables are configured. Otherwise it falls back to `backend/data/blueprints.seed.json`.

## Seed Import
The MVP catalog source of truth is `backend/data/blueprints.seed.json`, currently 63 curated metadata-only records.

Use `backend/scripts/import_blueprints_seed.py` to upsert the catalog into Supabase. It requires:
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

The Supabase schema adds a unique index on `source_url` so the importer can be run repeatedly without duplicating rows.

## Online Source Policy
ReCraft must not scrape or copy full external tutorials. External entries may store only metadata, original ReCraft summaries, materials/tools/tags, safety notes, source attribution, thumbnail URL where suitable, and outbound links.

## Blueprint Metadata and External Source Policy
- ReCraft stores curated metadata, not copied tutorials.
- External tutorials use `instructions_mode = "external_link"` with empty `steps`.
- Full instructions are opened on the original source via the CTA button.
- Instructables entries are manually curated external-link references only. No automatic Instructables scraping.
- Automatic importers should only be used for API-supported sources (YouTube Data API, iFixit API, Hackaday.io API, Thingiverse API, GitHub API, Openverse API) and must set `curation_status = "pending_review"` until approved.

## Seed Data Catalog
The canonical source of truth is `backend/data/blueprints.seed.json` (63 curated metadata records).
A copy is kept at `public/data/blueprints.seed.json` for frontend static fallback.
The import script `backend/scripts/import_blueprints_seed.py` handles validation, upsert, and fallback behavior.

## YOLO Plan
Do not install YOLO, PyTorch, OpenCV, or model files for this slice. Later, add a small CPU-first YOLO model and keep uploads temporary unless the user explicitly submits a gallery build.
