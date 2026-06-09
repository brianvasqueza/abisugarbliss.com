import type { MetadataRoute } from "next";
import { seoLastModified, siteUrl } from "@/data/seo";
import { publishedRoutes } from "@/data/site-routes";
import { services } from "@/data/services";
import { locations } from "@/data/locations";
import { locationPagePath, servicePagePath } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(seoLastModified);

  const mainRoutes = publishedRoutes.map((route) => ({
    url: route.path === "/" ? siteUrl : `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${siteUrl}${servicePagePath(s.slug)}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const locationRoutes = locations.map((l) => ({
    url: `${siteUrl}${locationPagePath(l.slug)}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...mainRoutes, ...serviceRoutes, ...locationRoutes];
}
