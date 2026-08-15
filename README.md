# Cake Lovers — React Rebuild

Same design, same animations, rebuilt as a proper React (Vite) app instead of
one giant HTML file.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL. `npm run build` produces a production
bundle in `dist/`.

## What changed vs. the original single HTML file

- **Architecture**: split into components, hooks, context, animation
  modules, i18n dictionaries, and a service layer — see the folder map
  below. No visual/design changes — CSS was ported as-is, just organized
  into per-area files under `src/styles/`.
- **Animations (Chapters 1 & 4)**: on inspection, the cake-orientation and
  ingredient-drop logic in the source file was already correct (tiers taper
  narrow-top/wide-base; ingredients converge inside the bowl's opening). The
  React version keeps that same logic but tightens the scroll-trigger
  timing so the ingredient drop starts the instant `#story` enters the
  viewport and finishes well before Chapter Two begins, removing any doubt.
  See the comments in `src/components/chapters/ChapterOne.jsx` and
  `ChapterFour.jsx`.
- **i18n**: the old `applyLanguage()` DOM-walker became a proper
  `LanguageContext` (`src/context/LanguageContext.jsx`), with dictionaries
  in `src/i18n/en.js` / `ar.js`.
- **Admin Portal**: scaffolded at `src/admin/` and mounted at `/admin/*`,
  currently a placeholder — see "Phase 2" below.

## Folder structure

```
src/
  components/
    layout/     Navbar, MobileMenu, Footer, Loader, ScrollProgress,
                PageWipe, CursorTrail, SiteLayout
    ui/         Button, LangToggle
    hero/       Hero
    chapters/   ChapterOne..ChapterFour (ingredients/mixing/baking/decorating)
    sections/   BestSellers, Categories, Fresh, Gallery, Testimonials,
                Celebrate, DripDivider
  pages/        Home.jsx (assembles the sections above)
  admin/        Admin Portal (placeholder — Phase 2)
  context/      LanguageContext
  hooks/        useReducedMotion, useViewport
  animations/   gsapSetup, revealGroup (shared ScrollTrigger helpers)
  i18n/         en.js, ar.js, index.js
  utils/        data.js (static product/category/review data)
  services/     api.js (data access layer — swap-in point for a real backend)
  styles/       base, nav, hero, story, sections, footer, rtl, responsive
```

## Phase 2 — Admin Portal

Not built yet by design (this pass was scoped to the React conversion).
`src/admin/AdminApp.jsx` documents the intended structure — auth with
session persistence, dashboard, product/category/order/customer CRUD,
website content & language editing, and settings — all reading through
`src/services/api.js` so it's a straight swap once a real backend
(Supabase/Firebase/Node) is available. Say the word and I'll build it out
next.
