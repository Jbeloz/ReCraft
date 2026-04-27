# ReCraft v2 Plan

## 1. Goal
Build ReCraft v2 as a simplified, modern, beginner-friendly product while preserving the same core idea and route flow.

## 2. Source of Truth
Use these files during implementation:
- docs/organized/architecture/basic-documentation.md
- docs/organized/architecture/copilot-guide.md
- docs/organized/architecture/current-project-check.md
- docs/organized/plans/flow.md
- docs/organized/plans/pages/home.md
- docs/organized/plans/pages/blueprints.md
- docs/organized/plans/pages/blueprint-detail.md
- docs/organized/plans/pages/scan.md
- docs/organized/plans/pages/gallery.md
- docs/organized/plans/pages/gallery-post.md
- docs/organized/plans/pages/auth.md
- docs/organized/plans/pages/profile.md
- docs/organized/plans/pages/settings.md

## 3. Build Principles
- Keep implementation simple and minimal.
- Only implement what is requested in each step.
- Make small incremental updates.
- Keep code readable and beginner-friendly.
- Reuse existing component patterns when possible.
- Keep routes and product flow stable.

## 4. Target Stack
- Frontend: React
- Backend: FastAPI
- AI/CV: YOLOv8 + OpenCV
- Database and Auth: Supabase (PostgreSQL)

## 5. Route Set to Keep
- /
- /blueprints
- /blueprint/:id
- /scan
- /gallery
- /gallery/:id
- /auth
- /profile
- /settings

## 6. Phase Plan

### Phase 0: Foundation Setup
- Finalize docs and implementation order.
- Confirm route map and page docs.
- Confirm screenshot references in docs/organized/plans/pages/screenshots (capture can be deferred to phase 6 if files are not present yet).
- Prepare minimal backend skeleton and frontend API layer.

Definition of done:
- Team can start coding from one clear plan.
- No ambiguity in routes, stack, and MVP scope.

### Phase 1: Frontend Core Pages
- Implement or refine Home, Blueprints, Blueprint Detail, Scan.
- Keep layout clean and modern.
- Keep interactions equivalent to flow docs.

Definition of done:
- Core navigation works end to end.
- Page hierarchy and section order match docs/pages.

### Phase 2: Discovery and Blueprint Experience
- Implement material scan and manual input flow.
- Implement blueprint listing filters and search.
- Implement step-by-step blueprint detail flow.

Definition of done:
- User can go from scan/input to blueprint detail and steps.

### Phase 3: Community and Accounts
- Implement Gallery and Gallery Post flow.
- Implement Auth page flow.
- Implement Profile and Settings flow.

Definition of done:
- User can sign in, view profile, update settings, browse/share gallery flow.

### Phase 4: Backend Integration
- Connect frontend to FastAPI endpoints.
- Connect auth and persistence with Supabase.
- Replace temporary mock behavior with API-backed behavior incrementally.

Definition of done:
- Main routes use backend data.
- Auth and core entities are persisted.

### Phase 5: YOLOv8 Integration
- Add scan endpoint and image handling pipeline.
- Return detected materials and confidence data.
- Feed detection output into blueprint matching logic.

Definition of done:
- Scan input produces usable material tags.
- Blueprint matching uses detection output.

### Phase 6: Polish and Release Prep
- Improve spacing, typography, and visual consistency.
- Improve loading, error, and empty states.
- Run final route-by-route QA against docs and screenshots.

Definition of done:
- Modern visual quality achieved.
- Stable end-to-end flow across all routes.

## 7. Phase Checklist
Use this to quickly track progress across all phases.

- [x] Phase 0: Foundation Setup
- [x] Phase 1: Frontend Core Pages
- [x] Phase 2: Discovery and Blueprint Experience
- [x] Phase 3: Community and Accounts
- [x] Phase 4: Backend Integration
- [ ] Phase 5: YOLOv8 Integration
- [ ] Phase 6: Polish and Release Prep

Current status:
- Phase 1 is complete for Home, Blueprints, Blueprint Detail, and Scan routes.
- Phase 2 is complete for scan/input -> blueprint discovery -> blueprint detail steps flow.
- Phase 3 is complete for Gallery, Gallery Post, Auth, Profile, and Settings routes.
- Phase 4 is complete with frontend API-first backend integration and Supabase auth/profile wiring.

## 8. MVP Acceptance Checklist
- Route flow is complete for all nine routes.
- Material detection path exists (upload or camera flow).
- Blueprint matching and step viewer work.
- Auth is functional.
- Gallery flow is functional.
- Profile and settings are functional.
- UI feels modern, simple, and readable.

## 9. Task Prompt Format (Use Every Time)
Copy this block into each implementation prompt:

You are assisting me in building ReCraft v2.

Rules:
- Keep everything simple and minimal
- Do not overengineer
- Only implement what I explicitly ask
- Follow current project structure and docs
- Prefer small incremental updates
- Keep code clear and readable
- Avoid unnecessary dependencies

Context:
- Project: ReCraft
- Stack: React, FastAPI, YOLOv8, OpenCV, Supabase
- Goal: Simplified modern v2 with same core flow

Task:
- Implement only this step: <write one specific step>

Output:
- Short summary
- Files changed
- Next suggested step

## 10. Immediate Next Step
Start with one small implementation slice:
- Build and verify the Home v2 route first (hero, section order, featured/recent data hooks), then continue with Blueprints and Blueprint Detail.

## Assets Imports
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





