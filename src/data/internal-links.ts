import type { InternalLinkGroup, SeoLink } from "@/types/seo";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { blogPostPath, locationPagePath, servicePagePath } from "@/lib/seo/routes";

const coreLinks = [
  {
    label: "Home",
    href: "/",
    anchorText: "custom dessert treats in Houston",
    title: "AbiSugarBliss home",
  },
  {
    label: "Events",
    href: "/events",
    anchorText: "custom treats for events",
    title: "Event dessert catering and custom treats",
  },
  {
    label: "Gallery",
    href: "/gallery",
    anchorText: "custom treat gallery",
    title: "AbiSugarBliss treat gallery",
  },
  {
    label: "Order",
    href: "/order",
    anchorText: "how to order custom treats",
    title: "How to order custom treats",
  },
  {
    label: "Contact",
    href: "/contact",
    anchorText: "contact AbiSugarBliss",
    title: "Contact AbiSugarBliss",
  },
] as const satisfies readonly SeoLink[];

export const serviceLinks = services.map(
  (service): SeoLink => ({
    label: service.name,
    href: servicePagePath(service.slug),
    anchorText: service.keyword,
    title: service.seoTitle,
  })
);

export const locationLinks = locations.map(
  (location): SeoLink => ({
    label: location.display,
    href: locationPagePath(location.slug),
    anchorText: location.keyword,
    title: location.seoTitle,
  })
);

export const internalLinkGroups = [
  {
    label: "Core pages",
    links: coreLinks,
  },
  {
    label: "Primary services",
    links: serviceLinks,
  },
  {
    label: "Target areas",
    links: locationLinks,
  },
] as const satisfies readonly InternalLinkGroup[];

export const getRelatedServiceLinks = (currentSlug?: string) =>
  serviceLinks.filter((link) => link.href !== (currentSlug ? servicePagePath(currentSlug) : ""));

export const getRelatedLocationLinks = (currentSlug?: string) =>
  locationLinks.filter((link) => link.href !== (currentSlug ? locationPagePath(currentSlug) : ""));

export const serviceLocationInternalLinkMatrix = services.flatMap((service) =>
  locations.map((location) => ({
    fromServicePath: servicePagePath(service.slug),
    fromLocationPath: locationPagePath(location.slug),
    serviceAnchorText: `${service.shortName} in ${location.city}`,
    locationAnchorText: `${location.city} custom dessert treats`,
  }))
);

export const futureInternalLinkRoots = {
  cityPages: locationPagePath("[city-slug]"),
  servicePages: servicePagePath("[service-slug]"),
  blogPosts: blogPostPath("[post-slug]"),
} as const;
