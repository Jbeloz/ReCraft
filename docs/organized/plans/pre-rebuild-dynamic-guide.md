# ReCraft Pre-Rebuild Dynamic Guide

## 1. Purpose
This guide is the pre-rebuild reference for converting ReCraft into a dynamic, scalable architecture while preserving the current UX, route flow, and page behavior.

Use this before implementation so the rebuild does not drift from the current product.

---

## 2. Source of Truth (Read First)
The rebuild must follow these docs in order:

1. docs/organized/plans/flow.md
2. docs/organized/plans/flow.md
3. docs/organized/plans/pages/home.md
4. docs/organized/plans/pages/blueprints.md
5. docs/organized/plans/pages/blueprint-detail.md
6. docs/organized/plans/pages/scan.md
7. docs/organized/plans/pages/gallery.md
8. docs/organized/plans/pages/gallery-post.md
9. docs/organized/plans/pages/auth.md
10. docs/organized/plans/pages/profile.md
11. docs/organized/plans/pages/settings.md
12. docs/architecture.md
13. project_architecture.md

Visual parity references:
- docs/organized/plans/pages/screenshots/home.png
- docs/organized/plans/pages/screenshots/blueprints.png
- docs/organized/plans/pages/screenshots/blueprint-detail.png
- docs/organized/plans/pages/screenshots/scan.png
- docs/organized/plans/pages/screenshots/gallery.png
- docs/organized/plans/pages/screenshots/gallery-post.png
- docs/organized/plans/pages/screenshots/auth.png
- docs/organized/plans/pages/screenshots/profile.png
- docs/organized/plans/pages/screenshots/settings.png

---

## 3. Current Project Snapshot (As-Is)

### 3.1 Route map (must stay the same)
- / (Home)
- /blueprints
- /blueprint/:id
- /scan
- /gallery
- /gallery/:id
- /auth
- /profile
- /settings

### 3.2 Current core architecture
- Routing: src/App.js
- Auth state: src/context/AuthContext.jsx
- Theme state: src/context/ThemeContext.jsx
- API wrapper (mock async): src/api/index.js
- Data source (static): src/api/mockData.js
- Auth persistence helpers: src/api/users.js

### 3.3 Current shared UI system
- Common components: src/components/common/
- Layout shell/nav: src/components/layout/
- Motion/animation components: src/components/reactbits/
- Page-level features: src/pages/<route>/components/

### 3.4 Current constraints to preserve
- Keep route structure and major section order from docs/organized/plans/flow.md.
- Keep auth-dependent profile behavior.
- Keep theme variables and theme switching behavior.
- Keep existing loading, not-found, and completion states.
- Keep motion patterns where already present.

---

## 4. Dynamic Rebuild Goals

1. Make all pages component-driven and data-driven.
2. Move feature data access out of page files into domain modules.
3. Standardize folders by domain and responsibility.
4. Keep UI output equivalent to current screenshots and page docs.
5. Make backend migration simple (mock API -> real API) without rewriting UI.

---

## 5. Recommended Folder Organization (Target)

Create this target structure during rebuild:

```text
src/
  app/
    AppProviders.jsx              # ThemeProvider + AuthProvider + future providers
    router.jsx                    # Central route definitions
  shared/
    components/
      common/
        Button.jsx
        Input.jsx
        Modal.jsx
        SectionHeader.jsx
        TagChip.jsx
        BlueprintCard.jsx
        GalleryCard.jsx
      layout/
        Navbar.jsx
        PageShell.jsx
      motion/
        BlurText.jsx
        CountUp.jsx
        FadeContent.jsx
        ScannerWidget.jsx
        SpotlightCard.jsx
        Waves.jsx
    lib/
      storage.js                  # localStorage helpers
      http.js                     # fetch client wrapper (future)
      constants.js                # global constants
      themeTokens.js              # CSS variable token sets
    styles/
      tokens.js                   # spacing, radii, shadows, z-index tokens
  features/
    auth/
      api/
        auth.api.js
      model/
        auth.store.js
      ui/
        AuthPage.jsx
        AuthCard.jsx
        AuthPanel.jsx
        SocialLogin.jsx
    home/
      api/
        home.api.js
      ui/
        HomePage.jsx
        HomeHero.jsx
        HomeInputSection.jsx
        HomeHowItWorks.jsx
        HomeFeatured.jsx
        HomeGallerySection.jsx
        HomeTestimonials.jsx
        HomeCTA.jsx
        HomeFooter.jsx
    blueprints/
      api/
        blueprints.api.js
      model/
        filters.store.js
      ui/
        BlueprintsPage.jsx
        BlueprintsHeader.jsx
        BlueprintsSidebar.jsx
        BlueprintsGrid.jsx
    blueprintDetail/
      api/
        blueprintDetail.api.js
      model/
        wizard.store.js
      ui/
        BlueprintPage.jsx
        BlueprintHeader.jsx
        BlueprintAside.jsx
        BlueprintWizard.jsx
        BlueprintSubmit.jsx
    scan/
      api/
        scan.api.js
      model/
        scanner.store.js
      ui/
        ScanPage.jsx
        ScanHeader.jsx
        ScanCameraCard.jsx
        ScanTypeCard.jsx
        ScanOrDivider.jsx
    gallery/
      api/
        gallery.api.js
      model/
        galleryFilters.store.js
      ui/
        GalleryPage.jsx
        GalleryHeader.jsx
        GalleryStats.jsx
        GalleryFilters.jsx
        GalleryGrid.jsx
    galleryPost/
      api/
        galleryPost.api.js
      ui/
        GalleryPostPage.jsx
        GalleryPostBreadcrumb.jsx
        GalleryStoryCarousel.jsx
        GalleryPostAside.jsx
        GalleryPostMore.jsx
    profile/
      api/
        profile.api.js
      ui/
        ProfilePage.jsx
        ProfileHeader.jsx
        ProfileStats.jsx
        ProfileBadges.jsx
        ProfileBuilds.jsx
        ProfileEmptyState.jsx
    settings/
      api/
        settings.api.js
      ui/
        SettingsPage.jsx
  entities/
    blueprint/
      blueprint.types.js
      blueprint.mappers.js
    galleryPost/
      galleryPost.types.js
      galleryPost.mappers.js
    user/
      user.types.js
      user.mappers.js
  services/
    api/
      client.js                   # central API client
      mock/
        mockData.js               # temporary mock source during migration
    analytics/
      events.js                   # optional future tracking
  index.js
```

Notes:
- Keep naming stable and explicit.
- Use page entry files named <Feature>Page.jsx.
- Keep route-specific UI under features/<feature>/ui.

---

## 6. Mapping From Current Files -> Target

### 6.1 App shell
- src/App.js -> src/app/router.jsx
- src/context/AuthContext.jsx -> src/features/auth/model/auth.store.js (or keep in src/app/providers during phase 1)
- src/context/ThemeContext.jsx -> src/shared/lib/themeTokens.js + provider in src/app/AppProviders.jsx

### 6.2 API and data
- src/api/index.js -> split into feature APIs (home.api.js, blueprints.api.js, gallery.api.js, etc.)
- src/api/mockData.js -> src/services/api/mock/mockData.js
- src/api/users.js -> src/shared/lib/storage.js + src/features/auth/api/auth.api.js

### 6.3 Shared components
- src/components/common/* -> src/shared/components/common/*
- src/components/layout/* -> src/shared/components/layout/*
- src/components/reactbits/* -> src/shared/components/motion/*

### 6.4 Pages
- src/pages/home/* -> src/features/home/ui/*
- src/pages/blueprints/* -> src/features/blueprints/ui/*
- src/pages/blueprint/* -> src/features/blueprintDetail/ui/*
- src/pages/scan/* -> src/features/scan/ui/*
- src/pages/gallery/* -> src/features/gallery/ui/*
- src/pages/gallery-post/* -> src/features/galleryPost/ui/*
- src/pages/auth/* -> src/features/auth/ui/*
- src/pages/profile/* -> src/features/profile/ui/*
- src/pages/settings/* -> src/features/settings/ui/*

---

## 7. Dynamic Component Strategy

### 7.1 Container + presentational pattern
For each page:
- Keep a page container responsible for data loading, route params, and state orchestration.
- Keep child components presentational and prop-driven.

Example pattern:
- BlueprintsPage: fetches data, handles query/filter/sort state.
- BlueprintsGrid: pure render from props list.
- BlueprintsSidebar: emits filter events only.

### 7.2 Reusable contracts
Standardize component contracts for key shared components:
- BlueprintCard receives normalized blueprint object.
- GalleryCard receives normalized gallery post object.
- TagChip receives label, active, onClick.
- SectionHeader receives label, title, subtitle, align.

### 7.3 Data normalization
Add mappers at entity level before rendering:
- toBlueprintCardViewModel(raw)
- toGalleryCardViewModel(raw)
- toProfileStatsViewModel(raw)

This keeps UI stable when backend payloads change.

---

## 8. State and Data Plan

### 8.1 State boundaries
- Global only for cross-app state (auth, theme).
- Feature-local for page interaction state (filters, wizard steps, scanner progress).
- Derived view-models in memoized selectors where needed.

### 8.2 API abstraction
During phase 1, keep current behavior by implementing a compatible API layer:
- getFeaturedBlueprints()
- getRecentPosts()
- getBlueprintById(id)
- getGalleryPosts(filters)
- getGalleryPostById(id)

Backed by mock first, then HTTP later with same signatures.

### 8.3 Persistence
Maintain current keys and behavior during rebuild:
- recraft_user
- recraft.theme

Do not change these keys until migration is complete.

---

## 9. Route and Flow Preservation Matrix

The rebuild must preserve this exact intent:

| Route | Preserve |
|---|---|
| / | Hero-first landing flow and section order |
| /blueprints | Search/filter/sort behavior and card density |
| /blueprint/:id | Header + sticky aside + step wizard + completion flow |
| /scan | Two-panel scan/type layout and scanner progression |
| /gallery | Header + stats + filters + responsive grid |
| /gallery/:id | Story carousel + aside + related section |
| /auth | Split-screen tabbed auth flow |
| /profile | Auth-gated profile and signed-in state sections |
| /settings | Theme cards, toggles, save feedback |

---

## 10. Rebuild Execution Plan (Safe Sequence)

### Phase A: Foundation
1. Add target folders and move shared files with no behavior changes.
2. Keep old imports working via temporary barrel exports.
3. Add router and provider wrappers in src/app.

### Phase B: Feature migration (one route at a time)
1. Home
2. Blueprints
3. Blueprint detail
4. Scan
5. Gallery
6. Gallery post
7. Auth
8. Profile
9. Settings

For each route:
- Move UI files.
- Add feature API adapter.
- Wire to router.
- Compare against docs/pages screenshot and flow docs.

### Phase C: Data migration hardening
1. Introduce API client abstraction.
2. Move mock data behind service interface.
3. Add error/loading boundary helpers.

### Phase D: Cleanup
1. Remove temporary compatibility exports.
2. Remove dead imports and old folders.
3. Final pass for naming consistency and docs updates.

---

## 11. Definition of Done (Per Route)
A route migration is complete only if all are true:
- Route path unchanged.
- Layout and section order match docs/organized/plans/pages/*.md.
- Core interactions unchanged.
- Loading/empty/not-found states preserved.
- Screenshot comparison passes against docs/organized/plans/pages/screenshots/*.png (when screenshot set is available).
- No new lint/build errors.

---

## 12. Pre-Rebuild Checklist
Run this checklist before coding:

- Confirm docs/organized/plans/flow.md is the baseline flow source.
- Confirm docs/organized/plans/pages/*.md cover each route.
- Confirm screenshot references are current.
- Confirm route map in src/App.js matches the docs.
- Confirm mock API signatures to preserve.
- Confirm auth and theme localStorage keys.
- Confirm which components are shared vs feature-specific.
- Confirm migration order and rollback plan.

---

## 13. Suggested Prompt Template For Each Migration Step
Use this when asking for implementation help per route:

"Migrate <route-name> to the new feature folder architecture using docs/organized/plans/pre-rebuild-dynamic-guide.md, docs/organized/plans/flow.md, and docs/organized/plans/pages/<route>.md as source of truth. Keep behavior and visual output equivalent. Do not change route path. Do not change auth/theme persistence keys. Return file moves, code changes, and validation steps."

---

## 14. Important Guardrails
- Do not redesign while migrating architecture.
- Do not mix architecture migration with new features.
- Do not break current props contracts until replacements are fully wired.
- Do not remove mock data until feature APIs are stable.
- Do not delete old folders until each route is verified.

This document is your pre-rebuild contract.

## Assets Imports
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





