import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/seo";
import { publishedRoutes } from "@/data/site-routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return publishedRoutes.map((route) => ({
    url: route.path === "/" ? siteUrl : `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
