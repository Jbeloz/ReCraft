# ReCraft Project Evaluation and Next-Step Model Plan

Date: 2026-04-28

## 1. Full-Project Audit Scope Completed

I scanned the full workspace structure and codebase, including:
- Active app (`src`, `backend`, `public`, `docs`, root config files)
- Legacy reference implementation (`legacy/src`, `legacy/docs`, `legacy/public`)
- Planning and architecture docs (`docs/organized/*`, `docs/legacy/*`)
- The target UI mockup (`recraft_full_landing.html`)

Audit notes:
- The base componentization and App shell have been completed.
- Current UI styling is functional but lacks the modern aesthetic, font weights, and spacing demonstrated in the target HTML mockup.

## 2. Honest Evaluation

Short answer: The structural foundation is built, but the visual layer needs a dedicated pass to achieve the target modern aesthetic.

### What is good now
- Route coverage exists for all core pages.
- The Home page and App Shell have been componentized successfully.
- Backend-first with Supabase/mock fallback is implemented.
- Auth/session flow is wired and stable enough for iterative development.

### What needs work right now
- The typography feels too generic. It needs the specific font weights (e.g., 800/900 for headings, tight letter-spacing) seen in the HTML mockup.
- The UI components (buttons, cards, badges) lack the specific padding, borders, and modern layout seen in the reference HTML.
- The shared assets (`src/assets/palette.js` and `src/assets/fonts.js`) need to be updated to enforce these modern styles app-wide.

## 3. Decision: Pause or Push?

Recommendation: **Execute a focused UI Modernization pass (Phase 1.5b) before continuing to Phase 4.**

Why this is the right move:
1. You have componentized the frontend, making global style changes much easier now.
2. Aligning the core typography and layout with the `recraft_full_landing.html` mockup now will ensure all future pages (Blueprints, Gallery) automatically look correct.
3. Once the design system matches the modern mockup, backend development can proceed without visual distractions.

## 4. ReCraft Rule System: Strict Model Assignment

Use models exactly by task type:
- 🟢 **Qwen 3.5 / 3.6 Plus**: UI, frontend layout, CRUD operations, visual polish only.
- 🟡 **MiniMax M2.7**: backend, core logic, API integration, async flows only.
- 🔴 **DeepSeek V4**: debugging, YOLO/CV issues, hard crashes only.

## 5. Step-by-Step Prompt Plan (Next Phase = Phase 1.5b Modernization)

Below are copy-ready prompts. Run each step in order.

---

### Step 1 — Typography & Modernization Pass (Target UI Alignment)
**Switch to model:** 🟢 Qwen 3.6 Plus

**Prompt to use:**

"You are working on the ReCraft React frontend. I need you to modernize the typography and component styling to match the aesthetic of `@recraft_full_landing.html`. The goal is a modern, clean UI.

Requirements:
- Read `@recraft_full_landing.html` and extract the font weights (e.g., 800/900 for headings), letter-spacing, and button/badge padding styles.
- Update `@src/assets/fonts.js` to enforce these modern typography rules globally.
- Apply these updated typography and spacing rules to the newly componentized `@src/pages/home/HomePage.tsx` (and its child components) and `@src/App.js` (Navbar).
- Ensure headings use the tighter letter-spacing and heavier weights seen in the HTML mockup.
- Do NOT change the hero background or overall page structure; focus purely on fonts, spacing, and CSS modernization.
- No backend changes.

Output:
- Files changed
- Specific typography and styling improvements made"

---

### Step 2 — Shared UI Consistency Pass Across Core Pages
**Switch to model:** 🟢 Qwen 3.5 Plus

**Prompt to use:**

"Now that the Home page and design system have been modernized, do a frontend consistency pass for `@src/pages/blueprints`, `@src/pages/blueprint`, `@src/pages/gallery`, `@src/pages/gallery-post`, `@src/pages/profile`, and `@src/pages/settings`.

Requirements:
- Read the newly updated `@src/assets/fonts.js` and `@src/assets/palette.js`.
- Normalize spacing/radius/shadow/button/input conventions across these pages to match the modern aesthetic of the Home page.
- Align heading hierarchy and section rhythm to the new modern standard.
- Keep all existing data logic and route behavior unchanged.
- Keep implementation simple and readable.

Output:
- Files changed
- Unified design rules applied
- Any page-specific follow-up items"

---

### Step 3 — Backend Integration Hardening
**Switch to model:** 🟡 MiniMax M2.7

**Prompt to use:**

"Now that the frontend baseline is modernized and consistent, harden backend integration for ReCraft.

Requirements:
- Review `@src/api/index.js` fallback chain (FastAPI -> Supabase -> mock) and improve error handling boundaries.
- Add clear typed/structured error payload handling in API helpers.
- Ensure async failures do not silently degrade UX.
- Keep current endpoint contract with `backend/app/main.py`.
- Do not do visual redesign in this step.

Output:
- Files changed
- Integration risks removed
- Remaining backend TODO list"

---

### Step 4 — Supabase Data and Auth Flow Hardening
**Switch to model:** 🟡 MiniMax M2.7

**Prompt to use:**

"Harden Supabase auth/profile/data persistence flows in ReCraft.

Requirements:
- Validate `@src/api/users.js` session sync, profile upsert, and sign-out reliability.
- Validate schema assumptions against `backend/supabase/schema.sql`.
- Add missing guards for null/partial user profile rows.
- Keep current UI unchanged.

Output:
- Files changed
- Edge cases fixed
- Test checklist for auth/session/persistence"

---

### Step 5 — Debugging Gate (Only If Problems Appear)
**Switch to model:** 🔴 DeepSeek V4

**Prompt to use:**

"Debug ReCraft runtime/build failures.

Scope restrictions:
- Only investigate crashes, failed builds, broken async behavior, or YOLO/CV runtime issues.
- No UI redesign and no feature expansion.

Deliverables:
- Root cause
- Minimal patch
- Verification steps and result"

## 6. Execution Order Summary

1. Step 1 (Qwen 3.6 Plus)  
2. Step 2 (Qwen 3.5 Plus)  
3. Step 3 (MiniMax M2.7)  
4. Step 4 (MiniMax M2.7)  
5. Step 5 (DeepSeek V4, only if debugging needed)

## 7. Final Recommendation

Execute Step 1 immediately to align the React components with the modern typography and styling defined in the `recraft_full_landing.html` mockup. Once this visual foundation is solid, you are clear to proceed with backend integration.