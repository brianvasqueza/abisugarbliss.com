# Local SEO Foundation

Scope: SEO infrastructure only. This document does not define a content marketing strategy, publishing calendar, blog plan, or promotional campaign.

## Foundation Summary

The local SEO foundation is built around two scalable page families:

- Service pages: `/services/[slug]`
- Location pages: `/locations/[slug]`

All page discovery, metadata, sitemap entries, schema, keyword mapping, and internal-link data are generated from canonical data files instead of one-off route logic.

## Target Areas

Canonical location targets live in `src/data/locations.ts`.

| Area | Slug | Page Path | Primary Keyword |
|---|---|---|---|
| Houston | `houston` | `/locations/houston` | `custom dessert treats Houston TX` |
| Katy | `katy` | `/locations/katy` | `custom dessert treats Katy TX` |
| Sugar Land | `sugar-land` | `/locations/sugar-land` | `custom dessert treats Sugar Land TX` |
| Richmond | `richmond` | `/locations/richmond` | `custom dessert treats Richmond TX` |
| Missouri City | `missouri-city` | `/locations/missouri-city` | `custom dessert treats Missouri City TX` |
| Pearland | `pearland` | `/locations/pearland` | `custom dessert treats Pearland TX` |
| Cypress | `cypress` | `/locations/cypress` | `custom dessert treats Cypress TX` |

## Primary Services

Canonical service targets live in `src/data/services.ts`.

| Service | Slug | Page Path | Primary Keyword |
|---|---|---|---|
| Chocolate Covered Strawberries | `chocolate-covered-strawberries` | `/services/chocolate-covered-strawberries` | `chocolate covered strawberries Houston TX` |
| Cake Pops | `cake-pops` | `/services/cake-pops` | `cake pops Houston TX` |
| Chocolate Covered Oreos | `chocolate-covered-oreos` | `/services/chocolate-covered-oreos` | `chocolate covered Oreos Houston TX` |
| Dessert Tables | `dessert-tables` | `/services/dessert-tables` | `dessert tables Houston TX` |
| Custom Treats | `custom-treats` | `/services/custom-treats` | `custom treats Houston TX` |
| Treat Boxes | `treat-boxes` | `/services/treat-boxes` | `treat boxes Houston TX` |

## Route Architecture

### Service Pages

Implemented files:

- `src/app/services/[slug]/page.tsx`
- `src/features/services/ServicePage.tsx`
- `src/data/services.ts`

Behavior:

- `generateStaticParams()` builds one static page per service.
- `generateMetadata()` uses `createServicePageMetadata(service)`.
- Unknown slugs return `notFound()`.
- Each page emits service-level JSON-LD through `createServicePageSchema(service)`.

Scalability:

- Add a service object to `src/data/services.ts`.
- The route, metadata, sitemap entry, schema, keyword target, and internal-link data update from the same source.

### Location Pages

Implemented files:

- `src/app/locations/[slug]/page.tsx`
- `src/features/locations/LocationPage.tsx`
- `src/data/locations.ts`

Behavior:

- `generateStaticParams()` builds one static page per location.
- `generateMetadata()` uses `createLocationPageMetadata(location)`.
- Unknown slugs return `notFound()`.
- Each page emits location-level JSON-LD through `createLocationPageSchema(location)`.

Scalability:

- Add a location object to `src/data/locations.ts`.
- The route, metadata, sitemap entry, schema, keyword target, and internal-link data update from the same source.

## Metadata Structure

Implemented files:

- `src/lib/seo/metadata.ts`
- `src/lib/seo/index.ts`

Metadata helpers:

- `createRootMetadata()`
- `createPageMetadata()`
- `createServicePageMetadata(service)`
- `createLocationPageMetadata(location)`

Standards:

- Canonicals use route path helpers.
- Open Graph and Twitter metadata share the same title, description, and image source.
- Root metadata remains centralized and separate from route markup.

## Path Helpers

Implemented file:

- `src/lib/seo/routes.ts`

Helpers:

- `servicePagePath(slug)` -> `/services/[slug]`
- `locationPagePath(slug)` -> `/locations/[slug]`
- `cityPagePath(slug)` remains as a compatibility alias.
- `blogPostPath(slug)` remains available for future use, but no blog/content strategy is defined here.

## Sitemap Foundation

Implemented file:

- `src/app/sitemap.ts`

Included URL sets:

- Core published routes from `src/data/site-routes.ts`
- Service routes from `src/data/services.ts`
- Location routes from `src/data/locations.ts`

Default sitemap settings:

- Service pages: monthly, priority `0.8`
- Location pages: monthly, priority `0.75`

## Keyword Mapping

Implemented file:

- `src/data/local-keywords.ts`

Exports:

- `serviceKeywordTargets`
- `locationKeywordTargets`
- `serviceLocationKeywordTargets`
- `localKeywordMap`

Purpose:

- Map each canonical service to its service page.
- Map each canonical area to its location page.
- Generate the 6×7 service-location keyword matrix for future scalability without creating unnecessary thin pages.

Matrix examples:

| Service | Location | Primary Matrix Keyword | Current Primary Path | Supporting Path |
|---|---|---|---|---|
| Cake Pops | Katy | `Cake Pops Katy TX` | `/services/cake-pops` | `/locations/katy` |
| Dessert Tables | Sugar Land | `Dessert Tables Sugar Land TX` | `/services/dessert-tables` | `/locations/sugar-land` |
| Treat Boxes | Pearland | `Treat Boxes Pearland TX` | `/services/treat-boxes` | `/locations/pearland` |

## Internal Linking Strategy

Implemented file:

- `src/data/internal-links.ts`

Exports:

- `internalLinkGroups`
- `serviceLinks`
- `locationLinks`
- `getRelatedServiceLinks(currentSlug?)`
- `getRelatedLocationLinks(currentSlug?)`
- `serviceLocationInternalLinkMatrix`
- `futureInternalLinkRoots`

Linking rules:

- Core pages link to conversion and trust pages.
- Service pages should cross-link to related services and target areas.
- Location pages should cross-link to primary services and neighboring target areas.
- The service-location matrix supplies anchor text for contextual modules when UI link sections are added.

No hidden or cloaked links were added. The foundation exposes link data for future UI components and maintains sitemap/schema discoverability today.

## Schema Opportunities

Implemented files:

- `src/lib/seo/schema.ts`
- `src/data/schema-opportunities.ts`

Implemented schema:

| Page Type | Schema | Status | Purpose |
|---|---|---|---|
| Global | `LocalBusiness` | Implemented | Defines AbiSugarBliss as a local dessert business. |
| Global | `WebSite` | Implemented | Connects website and business entities. |
| Global | `ItemList` | Implemented | Lists primary services and target areas. |
| Service | `Service` | Implemented | Describes each primary service and coverage area. |
| Location | `LocalBusiness` | Implemented | Describes area-specific availability. |
| FAQ | `FAQPage` | Implemented | Marks up ordering/customization FAQs. |
| Breadcrumb | `BreadcrumbList` | Implemented | Supports route hierarchy for core, service, and location pages. |

Homepage JSON-LD now includes:

- `createLocalBusinessSchema()`
- `createWebsiteSchema()`
- `createServiceSchema()`
- `createProductItemListSchema()`
- `createServiceItemListSchema()`
- `createLocationItemListSchema()`
- `createBreadcrumbSchema()`

Dynamic service pages include:

- `createServicePageSchema(service)`
- `createBreadcrumbSchema(route)`

Dynamic location pages include:

- `createLocationPageSchema(location)`
- `createBreadcrumbSchema(route)`

## Local Business Data

Implemented file:

- `src/data/local-seo.ts`

Updates:

- `serviceAreas` now maps from canonical location targets.
- `localProducts` maps from canonical primary services.
- `localServices` maps from canonical primary services.

This removes dependency on homepage card data and keeps schema aligned with the requested service and location foundation.

## Future Scalability Rules

Add a new service:

1. Add one object to `src/data/services.ts`.
2. Confirm keyword, metadata, image, and secondary keywords.
3. The static route, sitemap, service schema, keyword map, and internal-link data are generated automatically.

Add a new location:

1. Add one object to `src/data/locations.ts`.
2. Confirm keyword, metadata, neighborhood list, and delivery note.
3. The static route, sitemap, location schema, keyword map, and internal-link data are generated automatically.

Avoid:

- Creating one page for every service-location combination until there is enough unique service proof, local relevance, and operational reason.
- Duplicating metadata strings inside route files.
- Pulling SEO schema from homepage visual components.
- Adding hidden links for crawl discovery.

## Verification Checklist

Run after SEO foundation changes:

```bash
npm run lint
npm run build
```

Expected output:

- Static generation includes core routes, service routes, location routes, `robots.txt`, and `sitemap.xml`.
- No TypeScript or ESLint errors.
