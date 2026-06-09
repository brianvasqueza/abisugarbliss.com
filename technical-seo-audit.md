# Technical SEO Audit

Date: 2026-06-07

Scope: metadata, canonicals, sitemap, robots.txt, Open Graph, Twitter Cards, structured data, breadcrumbs, local business schema, image schema, FAQ schema, crawlability, indexability, Core Web Vitals, and Lighthouse performance.

## Executive Summary

The site now has a production-ready technical SEO foundation for the core routes, service pages, and location pages.

Implemented improvements:

- Centralized metadata generation for root, standard, service, and location pages.
- Fixed duplicate branded page titles on service/location routes.
- Added explicit page-level robots metadata.
- Added stable sitemap `lastmod` values.
- Added `Host` and sitemap discovery to `robots.txt`.
- Locked generated service/location route params with `dynamicParams = false`.
- Added image metadata registry with real dimensions and alt text.
- Added `ImageObject` structured data.
- Added homepage service/location `ItemList` schema.
- Improved product schema with canonical service URLs and images.
- Added favicon/icon handling and `/favicon.ico` redirect to prevent browser console 404s.
- Replaced render-blocking Google Fonts `@import` with Next.js self-hosted font loading.
- Added a narrow LCP-specific hero image paint override.

## Metadata

Implemented files:

- `src/lib/seo/metadata.ts`
- `src/lib/seo/index.ts`
- `src/data/seo.ts`
- `src/data/images.ts`

Status:

- Root metadata uses `createRootMetadata()`.
- Standard pages use `createPageMetadata()`.
- Service pages use `createServicePageMetadata(service)`.
- Location pages use `createLocationPageMetadata(location)`.
- Service and location pages receive keyword metadata from canonical SEO data.
- Open Graph and Twitter Card metadata share canonical title, description, and image data.
- Image width, height, and alt text are pulled from the image registry.

Fix applied:

- Service/location titles that already include `AbiSugarBliss` now render as absolute titles, preventing duplicated output like `... | AbiSugarBliss | AbiSugarBliss`.

## Canonical Tags

Verification:

- Checked all 20 sitemap URLs.
- Every URL returned `200`.
- Every URL had an absolute canonical URL.
- Every canonical matched the sitemap URL.
- No sitemap URL returned `noindex`.

Result:

- `20` checked
- `0` failed

## Sitemap

Implemented file:

- `src/app/sitemap.ts`

Included:

- 7 core published routes
- 6 service routes
- 7 location routes

Total indexable sitemap URLs:

- `20`

Production improvements:

- Added service and location route generation from canonical data.
- Added stable `lastmod` via `seoLastModified`.
- Preserved per-route `changefreq` and `priority`.

## Robots.txt

Implemented file:

- `src/app/robots.ts`

Rendered output includes:

- `User-Agent: *`
- `Allow: /`
- `Host: https://abisugarbliss.com`
- `Sitemap: https://abisugarbliss.com/sitemap.xml`

Result:

- Crawlable.
- Sitemap discoverable.

## Open Graph

Status:

- Root, standard, service, and location routes emit Open Graph title, description, URL, site name, locale, type, and image.
- Service pages use service-specific hero images.
- Location pages use a local product image.
- Root page uses the primary hero image.

Sample verification:

- `/` -> `https://abisugarbliss.com/images/real/strawberries-box-roses.jpg`
- `/services/cake-pops` -> `https://abisugarbliss.com/images/online/cakepops-party-display.jpg`
- `/locations/katy` -> `https://abisugarbliss.com/images/real/strawberries-platter.jpg`

## Twitter Cards

Status:

- All sampled pages emit `summary_large_image`.
- Twitter title, description, and image are aligned with page metadata.

Sample verified pages:

- `/`
- `/faq`
- `/services/cake-pops`
- `/locations/katy`

## Structured Data

Implemented file:

- `src/lib/seo/schema.ts`

Structured data emitted:

- `LocalBusiness`
- `Bakery`
- `WebSite`
- `Service`
- `Product`
- `ItemList`
- `ImageObject`
- `FAQPage`
- `BreadcrumbList`

Homepage schema:

- `LocalBusiness/Bakery`
- `WebSite`
- `Service`
- `Product ItemList`
- `Primary Services ItemList`
- `Target Areas ItemList`
- `ImageObject`
- `BreadcrumbList`

Service page schema:

- `Service`
- `ImageObject`
- `BreadcrumbList`

Location page schema:

- `LocalBusiness/Bakery`
- `ImageObject`
- `BreadcrumbList`

FAQ page schema:

- `FAQPage`
- `BreadcrumbList`

Verification:

- JSON-LD parsed successfully across all sitemap URLs.
- No malformed JSON-LD found during local production crawl.

## Breadcrumb Schema

Status:

- Core pages emit breadcrumb schema.
- Service pages emit breadcrumb schema.
- Location pages emit breadcrumb schema.
- FAQ page emits breadcrumb schema with FAQ schema.

Verification:

- Every sitemap URL includes at least one JSON-LD block.
- Every non-home route includes `BreadcrumbList`.

## Local Business Schema

Status:

- Homepage emits canonical `LocalBusiness/Bakery` schema.
- Location pages emit location-contextual `LocalBusiness/Bakery` schema.
- Business schema includes phone, price range, opening hours, payment methods, area served, and Instagram sameAs.
- Image is referenced by `ImageObject` `@id`.

Production note:

- Exact street address is not included because the business appears to operate by appointment/pickup/delivery. This avoids publishing unverifiable address data.

## Image Schema

Implemented:

- `IMAGE_ASSETS` registry in `src/data/images.ts`.
- `imageMetadata()` helper in `src/lib/images.ts`.
- `createImageObjectSchema()` in `src/lib/seo/schema.ts`.

Image schema includes:

- Absolute URL
- Content URL
- Width
- Height
- Caption
- Name
- `representativeOfPage`

## FAQ Schema

Implemented:

- `/faq` emits `FAQPage`.
- FAQ data comes from `src/features/faq/data/faqs.ts`.
- FAQ schema is paired with breadcrumb schema.

Verification:

- `/faq` rendered schema types: `FAQPage | BreadcrumbList`.

## Crawlability

Checks performed against local production server:

- `robots.txt` accessible.
- `sitemap.xml` accessible.
- All sitemap URLs return `200`.
- Dynamic service/location params are locked with `dynamicParams = false`.
- Unknown generated slugs are not treated as arbitrary indexable pages.

Result:

- Crawlability passed.

## Indexability

Checks performed:

- Canonical present on every sitemap URL.
- Canonical matches sitemap URL.
- `robots` meta allows indexing/following.
- `robots.txt` allows site crawl.

Result:

- Indexability passed for all 20 sitemap URLs.

## Core Web Vitals Lab Verification

Tool:

- Lighthouse CLI against local production server at `http://localhost:3001`.

Final lab values:

| Metric | Value | Status |
|---|---:|---|
| First Contentful Paint | `0.9s` | Good |
| Largest Contentful Paint | `3.0s` | Needs field validation |
| Cumulative Layout Shift | `0` | Good |
| Total Blocking Time | `0ms` | Good |
| Speed Index | `0.9s` | Good |

Implemented CWV improvements:

- Removed render-blocking Google Fonts `@import`.
- Switched to Next.js self-hosted Google fonts.
- Added eager/high-priority hero image behavior already in place.
- Added LCP-specific image paint override.
- Removed missing favicon console error.

Remaining watch item:

- Lighthouse mobile lab LCP is `3.0s`. The optimized hero image payload is approximately `51 KB`, TBT is `0ms`, CLS is `0`, and Performance score remains high. Validate with field data after deployment before making larger visual changes to the hero.

## Lighthouse Verification

Final Lighthouse scores:

| Category | Score |
|---|---:|
| Performance | `94` |
| SEO | `100` |
| Best Practices | `100` |
| Accessibility | `96` |

Remaining non-SEO notes:

- Accessibility reports a color contrast issue on the filled gold CTA button.
- Lighthouse reports small legacy JavaScript savings from framework output.
- LCP remains the only CWV lab watch item.

## Commands Run

```bash
npm run lint
npm run build
npm run start -- -p 3001
npx --yes lighthouse http://localhost:3001 --output=json --output-path=.lighthouse-home.json --chrome-flags='--headless --no-sandbox --disable-gpu' --only-categories=performance,seo,best-practices,accessibility --quiet
```

Results:

- ESLint passed.
- Production build passed.
- 26 static routes generated, including `/icon.svg`, `robots.txt`, and `sitemap.xml`.
- 20 sitemap URLs verified as crawlable/indexable.
- Lighthouse SEO score: `100`.
