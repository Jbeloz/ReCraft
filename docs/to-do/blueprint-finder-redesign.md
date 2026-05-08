# Blueprint Finder Redesign To-Do

## Completed In This Slice
- Added a 50-entry metadata-only seed catalog.
- Added backend search support for `q`, `materials`, `category`, `difficulty`, `source`, `timeMax`, and `sort`.
- Added optional Supabase seed import script with `source_url` upsert behavior.
- Updated frontend blueprint normalization for source-aware metadata.
- Redesigned Home around search, material chips, and scan fallback.
- Redesigned `/blueprints` as the main dense finder page.
- Redesigned `/blueprint/:id` as a source-aware detail page.
- Kept scan lightweight and routed material results to `/blueprints?materials=...`.
- Simplified docs into the current architecture and this to-do file.

## Remaining MVP Work
- Run the Supabase schema and seed import in the target Supabase project.
- Add saved blueprints after finder search is stable.
- Add stronger empty/error states once real Supabase data is used.
- Continue visual polish route-by-route for Gallery, Auth, Profile, and Settings.
- Add route-level automated tests for search/filter/detail behavior.

## Deferred
- YOLOv8/OpenCV install and model integration.
- Automatic URL parsing.
- Crawlers or scraping.
- Admin metadata entry UI.
- Full community-first redesign.

## Acceptance Checklist
- Home search routes to `/blueprints?q=...`.
- Material chips route to `/blueprints?materials=...`.
- Scan/manual flow routes to `/blueprints?materials=...`.
- `/blueprints` filters by text, materials, category, difficulty, source, and maximum time.
- `/blueprint/:id` shows attribution and external CTA for external records.
- External records do not show copied tutorial steps.
- `npm run build` passes.
- Backend search functions return local seed results when Supabase/backend runtime is not configured.
