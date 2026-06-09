import type { LocalKeywordTarget, ServiceLocationKeywordTarget } from "@/types/seo";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { locationPagePath, servicePagePath } from "@/lib/seo/routes";

export const serviceKeywordTargets = services.map(
  (service): LocalKeywordTarget => ({
    slug: service.slug,
    path: servicePagePath(service.slug),
    pageType: "service",
    primaryKeyword: service.keyword,
    secondaryKeywords: service.secondaryKeywords,
  })
);

export const locationKeywordTargets = locations.map(
  (location): LocalKeywordTarget => ({
    slug: location.slug,
    path: locationPagePath(location.slug),
    pageType: "location",
    primaryKeyword: location.keyword,
    secondaryKeywords: location.secondaryKeywords,
  })
);

export const serviceLocationKeywordTargets = locations.flatMap((location) =>
  services.map(
    (service): ServiceLocationKeywordTarget => ({
      serviceSlug: service.slug,
      locationSlug: location.slug,
      serviceName: service.name,
      city: location.city,
      path: servicePagePath(service.slug),
      supportingPath: locationPagePath(location.slug),
      primaryKeyword: `${service.shortName} ${location.city} TX`,
      supportingKeywords: [
        `${service.name} in ${location.city}`,
        `custom ${service.shortName.toLowerCase()} ${location.city}`,
        `${service.shortName.toLowerCase()} near ${location.city} TX`,
      ],
    })
  )
);

export const localKeywordMap = {
  services: serviceKeywordTargets,
  locations: locationKeywordTargets,
  serviceLocations: serviceLocationKeywordTargets,
} as const;
