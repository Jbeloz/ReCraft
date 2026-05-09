# Blueprint Metadata System — Implementation Plan

## Overview

Expand the existing 50-entry seed catalog to 63 recyclable/upcycling blueprint metadata entries, add proper validation and import tooling, and ensure the frontend and backend correctly handle external-link-only entries with source attribution.

---

## Legal / Content Policy

**Allowed:**
- Source title, source URL, source name
- Short ReCraft-written summaries (original text, not copied)
- Material tags, tool tags
- Difficulty estimate, estimated time
- Safety notes written by ReCraft
- Thumbnail only if permitted by source license

**Not allowed:**
- Copied full tutorial steps for external sources
- Copied article body or instructions
- Copied Instructables instructions
- Copyrighted images without license verification
- Automatic website scraping without permission

All Instructables entries use `instructions_mode: "external_link"` with empty `steps`.

---

## Step 1 — Create `backend/data/blueprints.seed.json`

**File:** `backend/data/blueprints.seed.json`

**Shape per entry:**
```json
{
  "title": "",
  "summary": "",
  "materials": [],
  "tools": [],
  "category": "",
  "difficulty": "easy | medium | hard",
  "estimated_time_minutes": null,
  "safety_notes": [],
  "tags": [],
  "source_name": "Instructables",
  "source_url": "",
  "thumbnail_url": null,
  "thumbnail_license": null,
  "license_type": "unknown",
  "instructions_mode": "external_link",
  "curation_status": "approved"
}
```

**Actions:**
- [ ] Create `backend/data/` directory
- [ ] Write 63 entries covering these categories:
  - Plastic bottles (self-watering planter, watering can, bird feeder, greenhouse cloche, bubble planter, etc.)
  - Plastic bags (plarn tote, jump rope, etc.)
  - Food packaging (seed starters, scoops, etc.)
  - Cardboard and boxes (wall shelf, laptop stand, drawer dividers, cat scratcher, puppet theater, toy castle, cable box, photo frame, storage bins, etc.)
  - Tin cans and metal cans (desk organizer, planter row, wind chime, lantern set, bracelet, etc.)
  - Newspaper and scrap paper (seed pots, notepad, bead bracelet, basket, etc.)
  - Old clothes and fabric (denim tote, t-shirt yarn rug, sweater pillow, draft stopper, bunting, produce bags, etc.)
  - Glass jars and bottles (lanterns, terrarium, soap dispenser, candle holders, pantry labels, vase, etc.)
  - Milk cartons and Tetra Pak (birdhouse, wallet, etc.)
  - Bottle caps and small recyclable parts (mosaic tray, plant markers, etc.)
- [ ] Keep existing 50 entries from `public/data/blueprints.seed.json` (matching by `source_url`)
- [ ] Add 13 new entries to reach 63 total
- [ ] All external entries: `steps` omitted or `[]`, `instructions_mode: "external_link"`
- [ ] All entries: `curation_status: "approved"`
- [ ] Original ReCraft-written summaries only (no copied text)
- [ ] `source_url` must be unique per entry

**Note:** The new file uses an extended schema (`curation_status`, `license_type`, `thumbnail_license`) compared to the existing seed file. The import script and API must handle both the old and new field sets.

---

## Step 2 — Create import script `backend/scripts/import_blueprints_seed.py`

**File:** `backend/scripts/import_blueprints_seed.py`

**Behavior:**
- Read `backend/data/blueprints.seed.json`
- Validate required fields per entry:
  - Required: `title`, `summary`, `source_url`, `instructions_mode`
  - If `instructions_mode === "external_link"`: `steps` must be empty or omitted
  - `source_url` must be non-empty and unique within the file
- Skip invalid entries with clear error messages (log to console)
- If Supabase env vars configured (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`):
  - Upsert into `public.blueprints` using `source_url` as unique key
- If Supabase not configured:
  - Fall back to local JSON use (print notice)
- Print import summary:
  - Total entries read
  - Inserted count
  - Updated count
  - Skipped count
  - Validation errors

**Actions:**
- [ ] Create `import_blueprints_seed.py`
- [ ] Handle both old schema (no `curation_status`, `license_type`, `thumbnail_license`) and new schema gracefully
- [ ] Map new fields to Supabase columns (add migration if needed — see Step 3)
- [ ] Test with and without Supabase configured

---

## Step 3 — Update Supabase schema `backend/supabase/schema.sql`

**File:** `backend/supabase/schema.sql`

**New columns on `blueprints` table:**

| Column | Type | Default | Notes |
|---|---|---|---|
| `curation_status` | text | `'approved'` | `'approved'`, `'pending_review'`, `'rejected'` |
| `license_type` | text | `'unknown'` | License classifier for source content |
| `thumbnail_license` | text | nullable | License for the thumbnail image |
| `thumbnail_url` | text | nullable | Already exists |

**Actions:**
- [ ] Add `curation_status`, `license_type`, `thumbnail_license` columns to schema
- [ ] Ensure `source_url` unique index remains intact
- [ ] Keep backward compatibility — existing rows default to `curation_status = 'approved'`

---

## Step 4 — Update `public/data/blueprints.seed.json`

The frontend fetches `/data/blueprints.seed.json` as a static fallback. After the 63-entry seed is finalized in `backend/data/`, update this file tomatch so the frontend fallback stays current.

**Actions:**
- [ ] Copy or sync the 63 entries into `public/data/blueprints.seed.json`
- [ ] Add `id` field (1–63) and include `curation_status`, `license_type`, `thumbnail_license` fields
- [ ] Verify the frontend `fetchSeedBlueprints()` and `normalizeBlueprint()` in `src/api/index.js` handle the new fields

---

## Step 5 — Update backend API (`backend/app/main.py`)

### `GET /api/v1/blueprints`

Support query parameters:
- `q` — search title, summary, materials, tags, category, source_name
- `materials` — filter by materials
- `category` — filter by category
- `difficulty` — filter by difficulty
- `source` — filter by source_name
- `timeMax` — filter by max estimated_time_minutes
- `sort` — `relevance` | `newest` | `easiest` | `shortest`

**Actions:**
- [ ] Verify existing search logic handles all parameters
- [ ] Ensure `normalize_blueprint()` maps new fields (`curation_status`, `license_type`, `thumbnail_license`)
- [ ] Ensure external-link entries never return `steps` content (only metadata, summary, source attribution, source_url)

### `GET /api/v1/blueprints/{id}`

Return single blueprint detail.

**Actions:**
- [ ] Ensure external-link detail responses include: metadata, materials, tools, safety notes, summary, source attribution, source_url, instructions_mode
- [ ] Ensure external-link detail responses do NOT include copied full tutorial steps

---

## Step 6 — Update frontend

### `src/api/index.js`

**Actions:**
- [x] Update `normalizeBlueprint()` to map new fields (`curation_status`, `license_type`, `thumbnail_license`)
- [x] Add `generatePlaceholderSteps()` — generates 5 original ReCraft guide steps (Prepare, Plan, Build, Finish, Safety Check) for any blueprint where `instructions_mode !== "native"`. Steps are based on the blueprint's own materials, tools, difficulty, and safety notes — never copied from external sources.
- [x] Add `instructionDisplayMode` derived field: `"native"` for authored ReCraft blueprints, `"placeholder"` for external blueprints with generated ReCraft guide steps.
- [x] Ensure `fetchSeedBlueprints()` handles the extended JSON schema
- [x] Verify 3-tier fallback still works: backend API → seed JSON → Supabase → mockData

### `src/pages/blueprints/BlueprintsPage.jsx`

Blueprint cards now show:
- [x] Title, Summary, Materials, Difficulty, Estimated time, Source badge, Match reason
- [x] "View Details" and "Start Build" buttons (both link to `/blueprint/:id`)
- [x] External "Open Source Tutorial" link removed from cards — users now start the build flow in-app

### `src/pages/blueprint/BlueprintDetailPage.jsx`

Detail page build flow:
- [x] Shows step-by-step viewer for **every** blueprint (native and external both have displayable steps)
- [x] Steps for external blueprints are labeled "ReCraft guide steps"
- [x] Steps for native blueprints are labeled "Build steps"
- [x] Progress state (`buildStarted`, `stepIndex`) for step navigation
- [x] "Start Build" CTA button to begin the build flow
- [x] "Next Step" button to advance through steps
- [x] "Post To Community" button on final step — links to `/gallery/new?blueprintId={id}`
- [x] Progress bar shown during build
- [x] Source attribution displayed as small metadata row, not as the main CTA
- [x] Source URL remains available for reference but is not the primary user action

### `src/pages/gallery/NewGalleryPostPage.jsx` (NEW)

New route `/gallery/new`:
- [x] Accepts `?blueprintId=123` query parameter to prefill form from the completed blueprint
- [x] Form fields: blueprint title, category, before image, after image (required), caption/build note
- [x] Submits through existing `submitGalleryPost` Supabase helper and `gallery-images` bucket
- [x] On success, navigates to the new gallery post detail if available, otherwise `/gallery`
- [x] Auth check: if signed out, shows clear sign-in prompt with link to `/auth`
- [x] Supabase check: if not configured, shows friendly "account setup needed" message instead of silent failure
- [x] Image upload failure: keeps form values and displays the error
- [x] Required field validation: after-image and blueprint title are required

### `src/pages/gallery/GalleryPage.jsx`

- [x] "Share Your Build" CTA now routes to `/blueprints` (users pick a blueprint first, then post from the build flow)

### `src/App.js`

- [x] Added route: `<Route path="/gallery/new" element={<NewGalleryPostPage />} />`

### Design decisions

- **External source links** are no longer the user-facing MVP action. They remain in the seed/database only for attribution, deduplication, and future cleanup.
- **ReCraft guide steps** are original placeholder steps generated from each blueprint's materials/tools/summary. No instructions are copied from Instructables, WikiHow, Make, or any other external source.
- **`instructionDisplayMode`** is a derived field (`"native" | "placeholder"`) exposed to the UI so components can distinguish between authored native steps and ReCraft-generated guide steps.
- **Posting to community** requires Supabase Auth and Storage. Local mock posting is not supported.
- Gallery submission continues using existing Supabase table/storage:
  - `gallery_posts` table
  - `gallery-images` bucket

---

## Step 7 — Update docs

### `docs/architecture.md`

Add section: **"Blueprint Metadata and External Source Policy"**

- [ ] ReCraft stores curated metadata, not copied tutorials
- [ ] External tutorials use `instructions_mode = "external_link"`
- [ ] Full instructions are opened on the original source
- [ ] Instructables entries are manually curated references only
- [ ] Automatic importers should only be used for API-supported sources and must go through `pending_review` before appearing publicly

### `docs/to-do/blueprint-finder-redesign.md`

Add checklist:
- [ ] Create seed JSON (`backend/data/blueprints.seed.json`)
- [ ] Add 63 recyclable blueprint metadata entries
- [ ] Add import script (`import_blueprints_seed.py`)
- [ ] Add search endpoint improvements
- [ ] Add detail endpoint improvements
- [ ] Update frontend blueprint cards
- [ ] Update blueprint detail page
- [ ] Add source attribution UI
- [ ] Add external tutorial CTA
- [ ] Verify no copied full tutorial steps stored
- [ ] Update `public/data/blueprints.seed.json` to match

---

## Step 8 — Future API importer architecture (no implementation now)

Do NOT implement automatic Instructables scraping.

Prepare architecture so future API-supported sources can be added:

| Source | API |
|---|---|
| YouTube | YouTube Data API |
| iFixit | iFixit API |
| Hackaday.io | Hackaday.io API |
| Thingiverse | Thingiverse API |
| GitHub | GitHub API (open-source DIY hardware) |
| Openverse | Openverse API (openly licensed images) |

**Future importer rules:**
- Imported entries start as `curation_status: "pending_review"`
- Must be approved by admin before appearing publicly
- Store metadata only, link out to original source
- No copied full instructions

---

## Test Plan

### Build
```bash
npm run build
```

### Backend smoke tests
```bash
GET /health
GET /api/v1/blueprints
GET /api/v1/blueprints?materials=plastic%20bottle
GET /api/v1/blueprints?materials=cardboard
GET /api/v1/blueprints?difficulty=easy
GET /api/v1/blueprints/{id}
```

### Seed import tests
- [ ] Import JSON successfully
- [ ] Confirm no duplicate source_urls
- [ ] Confirm all Instructables entries use `instructions_mode: "external_link"`
- [ ] Confirm no external entry has copied full steps
- [ ] Confirm search works by material tags

### Final checklist
- [ ] Files changed
- [ ] Final JSON schema matches plan
- [ ] Number of seed entries: 63
- [ ] Import behavior: upsert by `source_url`, skip invalid, print summary
- [ ] API endpoints updated
- [ ] Frontend pages updated
- [ ] `npm run build` passes
- [ ] No copied tutorial steps in any external-link entry