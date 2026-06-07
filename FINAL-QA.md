# Final Production QA

Goal: launch-ready website for `abisugarbliss.com`  
Audit date: May 28, 2026  
Framework: Next.js App Router

## Summary

The site passes production build, lint, TypeScript, route health, metadata, structured data, image, link, and responsive overflow checks.

Two mobile layout issues were found and fixed during this audit:

- Homepage hero content clipped/collided on mobile.
- `/order` and `/contact` had horizontal overflow at 375px viewport width.

One launch decision remains: `npm audit` reports dependency security advisories that require a breaking Next.js upgrade path.

## Critical Issues

None open.

Resolved during QA:

- Mobile homepage hero title/actions were clipping at 375px.
- Mobile `/order` page had horizontal overflow.
- Mobile `/contact` page had horizontal overflow.

## High Priority Issues

### Dependency Security Advisories

Status: Open

`npm audit --audit-level=moderate` reports 5 vulnerabilities:

- 4 high severity
- 1 moderate severity

Primary packages involved:

- `next`
- `postcss` nested under `next`
- `eslint-config-next` / `@next/eslint-plugin-next` dev tooling dependency chain

`npm audit fix` cannot resolve these without `npm audit fix --force`, which would install a breaking Next.js 16 upgrade. That should be handled as a deliberate framework upgrade task, not an automatic final-QA patch.

Mitigation applied:

- Tightened `next/image` remote pattern for Unsplash from broad hostname access to `/photo-*`.
- Added `sharp` for production image optimization.

Recommendation:

- Launch only if the deployment platform/runtime risk is acceptable.
- Schedule a dedicated Next.js 16 upgrade and regression pass before heavy traffic or paid promotion.

## Medium Priority Issues

### TikTok Link Requires Manual Browser Verification

Status: Needs manual confirmation

Automated checks:

- Instagram returned `200` after redirect.
- Facebook returned `200` after redirect.
- TikTok returned `403` to automated `curl`, which is common for TikTok bot protection.

Recommendation:

- Manually open `https://tiktok.com/@abisugarbliss` in a browser before launch.

### No Real Form Submission Exists

Status: Intentional / verify business decision

The site does not include a traditional HTML form. Ordering/contact flows currently use:

- Phone link
- Instagram link
- Contact page links
- Order CTA links

Recommendation:

- If a form is expected later, add backend handling, spam protection, success/error states, and tracking.

### Custom 404 Page

Status: Recommended

Unknown routes correctly return `404`, but the site uses the default Next.js not-found page.

Recommendation:

- Add a branded `not-found.tsx` before public launch polish.

## Recommendations

### Search Console

- Deploy production site to `https://abisugarbliss.com`.
- Verify the domain property in Google Search Console.
- Submit `https://abisugarbliss.com/sitemap.xml`.
- Inspect `/`, `/contact`, `/order`, and `/faq` after deployment.

### Performance

- Run PageSpeed Insights against the deployed production URL.
- Keep `sharp` installed for self-hosted production image optimization.
- Consider migrating Google Fonts to `next/font/google` in a future visual-regression-safe pass.

### SEO

- Keep future pages tied to the route registry.
- Add real pickup/business address schema only if there is a public customer-facing address.
- Add product prices to schema only if fixed prices are published on the website.

### Accessibility

- Continue testing keyboard focus order when adding future interactive features.
- Keep the skip link and reduced-motion support in place.

## Verification Results

### Commands

```bash
npm run build
npm run lint
npx tsc --noEmit
npm audit --audit-level=moderate
```

Results:

- `npm run build`: passed
- `npm run lint`: passed, no warnings or errors
- `npx tsc --noEmit`: passed
- `npm audit --audit-level=moderate`: failed due dependency advisories requiring a breaking Next.js upgrade

Note:

- `npx tsc --noEmit` should be run after `next build`, not in parallel, because the project includes `.next/types/**/*.ts`.

### Route Health

Checked against local production server:

- `/`: `200`
- `/about`: `200`
- `/gallery`: `200`
- `/events`: `200`
- `/order`: `200`
- `/contact`: `200`
- `/faq`: `200`
- `/robots.txt`: `200`
- `/sitemap.xml`: `200`
- `/missing-page`: `404`

### Responsiveness

Checked with headless Chrome at:

- Mobile: `375x812`
- Tablet: `768x1024`
- Desktop: `1440x1000`
- Large desktop: `1920x1080`

Routes checked:

- `/`
- `/about`
- `/gallery`
- `/events`
- `/order`
- `/contact`
- `/faq`

Result:

- No horizontal overflow detected after fixes.
- Every route retained one `h1`.
- Every route retained `main#main-content`.

### SEO And Metadata

Generated HTML checks:

- Every published page has exactly one canonical tag.
- Every published page has one `h1`.
- JSON-LD parses as valid JSON.
- Sitemap includes all 7 published pages.
- Robots allows crawling and points to the sitemap.

### Images

Generated HTML checks:

- Homepage: 23 images, 23 optimized through `/_next/image`, 22 lazy-loaded.
- About: 1 optimized lazy-loaded image.
- Events: 3 optimized lazy-loaded images.
- Gallery: 14 optimized lazy-loaded images.
- Missing image alt text count: `0`.

### Links

Internal link check:

- No broken internal routes found.
- No missing homepage anchors found.

External link check:

- Instagram: reachable
- Facebook: reachable
- TikTok: automated request blocked with `403`; manual browser verification recommended

## Launch Readiness

Code quality, routing, rendering, metadata, structured data, links, images, accessibility basics, and responsive behavior are launch-ready.

Security dependency advisories remain the only high-priority launch decision. Treat the site as ready for soft launch or staging review, and plan the Next.js major-version upgrade before broader promotion.
