# Architecture Refinement Report

Source of truth: `documentation/design-system-audit.md`

## Executive Summary

The refactor focused on architectural duplication and dead code while preserving the audited visual system: colors, typography, spacing, grids, section order, image choices, copy, motion classes, and UX remain unchanged.

Implemented changes were intentionally narrow:

- Consolidated duplicate scroll-reveal systems into one route-aware motion module.
- Removed unused `framer-motion`.
- Centralized image URL resolution for local and Unsplash-backed images.
- Moved root metadata construction into SEO utilities.
- Added a SEO barrel export for route metadata and schema helpers.
- Removed tracked legacy/dead files outside the Next.js render path.
- Reduced unnecessary page-level client components by removing page-owned reveal hooks.

## Audit Findings

### Duplicate Components

Found:

- `src/components/ui/Animation.tsx`
- `src/components/ui/ScrollReveal.tsx`
- `src/hooks/useScrollReveal.ts`

The audit identified two active IntersectionObserver implementations with different thresholds. The wrapper component and observers were spread across `components/ui` and `hooks`, which made motion behavior harder to reason about.

Implemented:

- Added `src/components/ui/motion/AnimateOnScroll.tsx`.
- Added `src/components/ui/motion/ScrollReveal.tsx`.
- Added `src/components/ui/motion/index.ts`.
- Deleted the old `Animation.tsx`, `ScrollReveal.tsx`, and `useScrollReveal.ts`.
- Updated all imports to use the motion module.

### Duplicate Utility Functions

Found:

- `ImageTile.tsx` resolved local vs. Unsplash images directly.
- `data/seo.ts` independently resolved the OG image path.

Implemented:

- Added `isLocalImage`, `imageSource`, and `absoluteImageSource` in `src/lib/images.ts`.
- Updated `ImageTile` and SEO data to use the shared image helpers.

### Duplicate Animations

Found:

- Layout-level scroll reveal observer.
- Page-level `useScrollReveal()` hook.
- Shared `.animate-on-scroll` CSS class.

Implemented:

- Kept the existing `.animate-on-scroll` and `.is-visible` CSS output intact.
- Replaced the dual observers with one route-aware `ScrollReveal` mounted in `layout.tsx`.
- Used the page-level audit timing semantics: `threshold: 0.12`, `rootMargin: "0px 0px -8% 0px"`.
- Preserved once-visible behavior by unobserving elements after reveal.

### Duplicate Styling Patterns

Found:

- Repeated inline section backgrounds, radial glows, grids, glass cards, and CTA button patterns.
- These values are highly visual and explicitly documented in the audit as exact values.

Implemented:

- No broad visual abstraction was applied to section styling in this pass.
- Reason: extracting those inline values into new section primitives would increase visual regression risk without a baseline screenshot diff suite.
- The current refactor preserves the exact audited styles while making motion, SEO, and image handling cleaner.

### Unused Dependencies

Found:

- `framer-motion` installed but not imported anywhere.

Implemented:

- Removed `framer-motion` from `package.json`.
- Updated `package-lock.json`.

### Dead Code

Found:

- Root `index.html` legacy prototype was tracked but not referenced by the Next.js app.
- `src/assets/screenshots/full.png` was tracked but not referenced by the app.
- Raw source assets under `src/assets/` remain ignored and outside the production image path.

Implemented:

- Removed `index.html`.
- Removed `src/assets/screenshots/full.png`.
- Kept production images in `public/images/`.

### Unnecessary Wrappers

Found:

- Page components existed as client components primarily to call `useScrollReveal()`.

Implemented:

- Removed `useScrollReveal()` calls from page-level feature components.
- Removed unnecessary `"use client"` directives from non-interactive page shells.
- Kept client boundaries only where needed: interactive buttons, image loading state, navigation, sticky CTA, and the route-aware reveal observer.

## Improved Architecture

### Component Organization

Before:

- Motion primitives were mixed into `src/components/ui`.
- Reveal behavior existed in both `components` and `hooks`.

After:

- Motion lives in `src/components/ui/motion`.
- Page and section components import `AnimateOnScroll` from the motion module.
- Root layout mounts the single `ScrollReveal` observer.

### Route Structure

Preserved:

- App Router route files remain thin.
- Feature page implementations remain in `src/features`.

Improved:

- Route pages import SEO helpers from a single `@/lib/seo` entry point.
- Page shells no longer become client components solely for animation setup.

### SEO Utility Structure

Before:

- Root metadata was assembled inline in `src/app/layout.tsx`.
- Page metadata and schema helpers were imported from separate internal files.

After:

- `createRootMetadata()` lives in `src/lib/seo/metadata.ts`.
- `src/lib/seo/index.ts` exports metadata, schema, and route path helpers.
- Route pages can depend on `@/lib/seo` as the public SEO utility surface.

### Image Handling

Before:

- Local and remote image source decisions were duplicated.

After:

- `src/lib/images.ts` owns image source resolution.
- `ImageTile` uses `imageSource()`.
- SEO data uses `absoluteImageSource()`.

### Metadata Organization

Before:

- Root metadata was coupled to layout markup.

After:

- Layout imports `createRootMetadata()` and remains focused on document shell concerns.

### Reusable Section Architecture

Preserved:

- Existing section JSX and inline design values remain in place to protect exact visual output.

Improved:

- Motion composition is reusable through `AnimateOnScroll`.
- Section reveal behavior is centralized and route-aware.

Deferred:

- A future visual-safe pass can introduce `SectionSurface`, `SectionContainer`, and card-shell primitives after screenshot baselines are available.

## Verification

Commands run:

```bash
npm run lint
npm run build
```

Result:

- Lint passed with no warnings or errors.
- Production build passed.
- Static routes generated successfully.

Build impact:

- Removing page-level client boundaries reduced the reported first-load JS for several pages.

## Notes

NPM still reports dependency advisories after uninstalling `framer-motion`. Those advisories are outside the architectural refactor and may require a separate dependency-upgrade pass because `npm audit fix --force` can introduce breaking changes.
