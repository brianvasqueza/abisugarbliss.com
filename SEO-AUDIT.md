# Technical SEO Audit

Target market: Houston, Texas  
Framework: Next.js App Router  
Goal: Prepare the site for Google Search Console submission.

## Executive Summary

The site is technically ready for Google Search Console submission after deployment to `https://abisugarbliss.com`.

The current build generates static, crawlable pages for:

- `/`
- `/about`
- `/gallery`
- `/events`
- `/order`
- `/contact`
- `/faq`

The audit confirmed:

- Sitemap generation is active.
- `robots.txt` allows crawling and references the sitemap.
- Every indexable page has one canonical URL.
- Every indexable page has one `h1`.
- Metadata, OpenGraph, and Twitter metadata are present.
- JSON-LD is valid JSON in prerendered HTML.
- Images render through Next.js image optimization.
- Non-hero images lazy load.
- Image alt text is present.
- Primary navigation uses crawlable links.

## Fixes Applied

### Sitemap Generation

Issue:

- Sitemap generation was present but needed to stay tied to the route registry as more pages are added.

Fix:

- `src/app/sitemap.ts` now maps from `publishedRoutes` in `src/data/site-routes.ts`.
- Future city, service, and blog routes have a typed registry foundation without generating unnecessary pages.

Verification:

- Generated sitemap includes 7 canonical URLs.
- Build output includes `/sitemap.xml`.

### Robots.txt

Issue:

- No blocking issue found.

Fix:

- Existing `robots.ts` was validated.

Verified output:

```txt
User-Agent: *
Allow: /

Sitemap: https://abisugarbliss.com/sitemap.xml
```

### Canonical Tags

Issue:

- Canonical tags needed verification across all routes.

Fix:

- Page metadata now uses centralized route data and metadata helpers.

Verification:

- Each generated page has exactly one canonical tag.
- Canonicals resolve to the production domain.

### Metadata Validation

Issue:

- Metadata existed, but page-level metadata needed a consistent architecture for future pages.

Fix:

- Added reusable metadata generation in `src/lib/seo/metadata.ts`.
- Route metadata now comes from `src/data/site-routes.ts`.
- OpenGraph and Twitter metadata are generated consistently per page.

Verification:

- All routes include title, description, canonical, OpenGraph, Twitter card, and robots metadata.

### Structured Data

Issue:

- Structured data needed stronger local SEO coverage and route hierarchy signals.

Fix:

- Added structured data helpers in `src/lib/seo/schema.ts`.
- Homepage now emits:
  - `LocalBusiness`
  - `Bakery`
  - `WebSite`
  - `Service`
  - `Product` ItemList
  - `BreadcrumbList`
- FAQ page emits:
  - `FAQPage`
  - `BreadcrumbList`
- Other main pages emit:
  - `BreadcrumbList`

Verification:

- JSON-LD scripts parse as valid JSON in generated HTML for all published pages.

### Image Optimization

Issue:

- Shared image tiles were using raw `<img>` tags.

Fix:

- `src/components/ui/ImageTile.tsx` now uses `next/image`.
- Hero image is prioritized.
- Non-hero images lazy load.
- Images use async decoding.
- Unsplash fallback images are allowlisted in `next.config.mjs`.

Verification:

- Generated pages output optimized `/_next/image` image URLs.
- Missing alt text count is `0`.

### Lazy Loading

Issue:

- Lazy loading needed verification after image migration.

Fix:

- Default image behavior remains lazy.
- Hero image remains eager/high priority.

Verification:

- Homepage generated 23 optimized images.
- 22 homepage images lazy load.
- Hero image is prioritized.

### Core Web Vitals

Issue:

- Image delivery and font connection setup could be improved.

Fix:

- Migrated reusable images to Next.js image optimization.
- Added font preconnects for Google Fonts.
- Preserved the current visual design and typography.

Notes:

- The site still imports Google Fonts from CSS. For the next performance pass, consider migrating fonts to `next/font/google` only after visual regression testing.

### Accessibility

Issue:

- Keyboard users needed a direct way to skip repeated navigation.
- Motion-sensitive users needed reduced-motion support.

Fix:

- Added a skip link to `#main-content`.
- Added `prefers-reduced-motion` CSS handling.
- Confirmed pages use one `h1` and semantic `main`.

Verification:

- Every published page includes `main id="main-content"`.
- Every published page has exactly one `h1`.

### Crawlability

Issue:

- Primary navigation used buttons for section navigation, which is less crawlable than links.

Fix:

- Primary and mobile navigation now use real anchor links with the same visual styling and smooth-scroll behavior.
- Seasonal promo CTA now uses an anchor link.

Verification:

- Header and mobile navigation expose crawlable `href` values.

## Indexing Readiness

Status: Ready after deployment.

Requirements before Search Console submission:

- Production site must resolve at `https://abisugarbliss.com`.
- HTTPS must be active.
- Submit `https://abisugarbliss.com/sitemap.xml`.
- Inspect the homepage URL in Search Console after deployment.

No `noindex` directives were found on published pages.

## Page Hierarchy

Verified hierarchy:

- Each published route has one `h1`.
- Supporting sections use lower-level headings.
- Breadcrumb schema is present for hierarchy context.
- The homepage remains the primary brand and service hub.

## URL Structure

Current URL structure is clean and crawlable:

- `/`
- `/about`
- `/gallery`
- `/events`
- `/order`
- `/contact`
- `/faq`

Future-ready route foundations exist for:

- `/locations/[city-slug]`
- `/services/[service-slug]`
- `/blog/[post-slug]`

No future pages were generated during this audit.

## Remaining Recommendations

### High Priority

- Submit the sitemap in Google Search Console after deployment.
- Add and verify the domain property in Google Search Console.
- Run the deployed URL through Google's Rich Results Test.
- Run the deployed URL through PageSpeed Insights because lab and field Core Web Vitals require a live URL.

### Medium Priority

- Add real business address details to LocalBusiness schema if the business uses a public pickup location.
- Add exact product pricing only if fixed prices are published on the site.
- Consider shortening long meta descriptions after brand approval.
- Add a custom 404 page.

### Future Growth

- Create one focused Houston service page only when there is enough unique content.
- Create city pages only for real service areas with unique local proof.
- Add blog posts only when they answer real customer questions or support service pages.
- Keep future sitemap entries tied to `publishedRoutes` or the future route registries.

## Verification Commands

Production build:

```bash
npm run build
```

Result:

- Build passed.
- Static routes generated successfully.
- `/robots.txt` generated.
- `/sitemap.xml` generated.

Generated HTML checks:

- All 7 published pages have one `h1`.
- All 7 published pages have one canonical tag.
- All 7 published pages have valid JSON-LD.
- All rendered images have alt text.
