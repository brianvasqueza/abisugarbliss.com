import { getPublishedRoute } from "@/data/site-routes";
import { blogPostPath, cityPagePath, servicePagePath } from "@/lib/seo/routes";

export const internalLinkGroups = [
  {
    label: "Core pages",
    links: [
      getPublishedRoute("/"),
      getPublishedRoute("/about"),
      getPublishedRoute("/gallery"),
      getPublishedRoute("/events"),
    ],
  },
  {
    label: "Ordering pages",
    links: [getPublishedRoute("/order"), getPublishedRoute("/contact"), getPublishedRoute("/faq")],
  },
] as const;

export const futureInternalLinkRoots = {
  cityPages: cityPagePath("[city-slug]"),
  servicePages: servicePagePath("[service-slug]"),
  blogPosts: blogPostPath("[post-slug]"),
} as const;
