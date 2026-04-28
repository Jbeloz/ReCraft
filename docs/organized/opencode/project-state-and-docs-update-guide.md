# ReCraft — Project State & Docs Update Guide

Date: 2026-04-28

Purpose: a compact, copy-ready snapshot of the current codebase (Phase 4 state) and a short checklist of which docs to update whenever code or progress changes. Use this as the single source for automation prompts and quick human handoffs.

---

## 1 — Core runtime files (what holds the app)
These are the important files and folders to inspect or change when working on features, fixes, or docs.

- Frontend entry & shell
  - `src/index.js` — app bootstrap (BrowserRouter wrapper)
  - `src/App.js` — top-level shell, `NavBar`, and the route map
- API layer
  - `src/api/index.js` — unified data API (backend -> supabase -> mock fallback)
  - `src/api/users.js` — auth/session helpers (Supabase + local fallback)
  - `src/api/supabaseClient.js` — Supabase client instantiation
  - `src/api/mockData.js` — local mock data used as fallback
- Pages (route surface)
  - `src/pages/home/HomePage.jsx`
  - `src/pages/blueprints/BlueprintsPage.jsx`
  - `src/pages/blueprint/BlueprintDetailPage.jsx`
  - `src/pages/scan/ScanPage.jsx`
  - `src/pages/gallery/GalleryPage.jsx`
  - `src/pages/gallery-post/GalleryPostPage.jsx`
  - `src/pages/auth/AuthPage.jsx`
  - `src/pages/profile/ProfilePage.jsx`
  - `src/pages/settings/SettingsPage.jsx`
- Shared assets & tokens
  - `src/assets/palette.js` — color tokens
  - `src/assets/fonts.js` — font families, sizes, weights
  - `src/assets/images/` — hero and other images (e.g. `hero-recycled.jpg`)
- Components and small libs
  - `src/components/` — common UI pieces (cards, inputs, modal, etc.)
  - `src/pages/common/PlaceholderPage.jsx` — small helper
- Backend (Phase 4)
  - `backend/app/main.py` — FastAPI endpoints (health, blueprints, gallery, recent posts)
  - `backend/supabase/schema.sql` — recommended Supabase schema (profiles, blueprints, gallery_posts)
  - `backend/supabase/seed.sql` — seed data for development
  - `backend/requirements.txt` — backend dependencies
- Project config & docs
  - `package.json` — frontend scripts and deps
  - `.env.example` — environment keys template (REACT_APP_SUPABASE_URL, REACT_APP_SUPABASE_ANON_KEY, REACT_APP_API_BASE_URL)
  - `README.md` and `docs/organized/` (plans & architecture)
- Legacy reference (richer UI/components)
  - `legacy/src/` — componentized versions and page breakdowns useful as visual & structural references

Notes:
- The active runtime is under `src/` + `backend/` (Phase 4). The `legacy/` folder contains componentized, higher-fidelity implementations that can be used to restore visual richness.

---

## 2 — Quick status snapshot (Phase 4 readiness)
- Routing: full route set implemented and wired in `src/App.js`.
- Backend: FastAPI endpoints present and usable for basic data (no YOLOv8 yet).
- Auth: Supabase client and session helpers exist; profile upsert fixed for active sessions.
- Build: frontend `npm run build` completes successfully in this workspace.

---

## 3 — Minimal update checklist: what docs to update after changes
Keep this short and repeatable. Whenever you make code changes, run through this list and update the referenced doc(s):

- If you change routes, pages, or page structure:
  - Update `docs/organized/plans/flow.md` (route order and notes)
  - Update the specific page doc in `docs/organized/plans/pages/<page>.md` (e.g., `home.md`, `blueprints.md`)
- If you change shared tokens, design tokens, or assets:
  - Update `docs/organized/architecture/basic-documentation.md` and `docs/organized/architecture/architecture.md` (assets imports and tokens)
  - Update any page screenshots in `docs/organized/plans/pages/screenshots/` (capture new snapshot)
- If you change API contracts or backend schema:
  - Update `backend/supabase/schema.sql` if DB shape changed
  - Update `backend/supabase/seed.sql` (if sample data changed)
  - Update `docs/organized/architecture/current-project-check.md` and `docs/organized/plans/v2-plan.md` (phase status)
- If you change auth/session behavior:
  - Update `src/api/users.js` comments and `docs/organized/plans/auth.md` (auth flows)
- If you add or remove significant features (Phase X completed):
  - Mark progress in `docs/organized/plans/v2-plan.md` (phase checklist)
  - Add a short entry to `docs/organized/architecture/current-project-check.md` about what changed and why
- For any visual polish / UI baseline changes:
  - Add before/after screenshots to `docs/organized/plans/pages/screenshots/` and update the page docs (`home.md`, etc.) to reflect component splits

Always include in doc updates:
- What changed (one-line summary)
- Files changed (list)
- Dev/test steps to validate (commands)
- Any backward-incompatible effects or required env changes

---

## 4 — Short developer checklist (how to validate common tasks)
- Build frontend:

```bash
npm install
npm run build
```

- Run dev frontend:

```bash
npm start
```

- Run backend (from project root):

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

- Run quick smoke test against API (example):

```bash
curl http://localhost:8000/api/v1/featured-blueprints
```

- Capture page screenshot (manual): open dev site and save to `docs/organized/plans/pages/screenshots/` with clear filename: `home-before.png` / `home-after.png`.

---

## 5 — How to use this file for automation or prompts
- Use this file path `docs/organized/opencode/project-state-and-docs-update-guide.md` as the single doc to reference in automation prompts when asking for status-aware changes.
- When writing task prompts for models, include the relevant files listed in section 1 and the checklist items from section 3.

---

## 6 — Short next steps (recommended now)
1. Run a short UI polish sprint (3–5 days) on `src/App.js` and `src/pages/home/*` using `legacy/src` components as visual reference.
2. Update `docs/organized/plans/v2-plan.md` and `docs/organized/architecture/current-project-check.md` to mark UI sprint start and list expected deliverables.
3. After polish, run backend hardening tasks and update `backend/supabase/schema.sql` if required.

---

If you want, I can now:
- extract the exact file lists for each page (component-by-component) into this doc, or
- create simple before/after screenshot capture script and add it to `legacy/scripts`.

Tell me which one you'd like next.