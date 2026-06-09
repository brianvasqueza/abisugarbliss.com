import HomePage from "@/features/home/HomePage";
import JsonLd from "@/components/seo/JsonLd";
import { getPublishedRoute } from "@/data/site-routes";
import {
  createBreadcrumbSchema,
  createHomeImageSchema,
  createLocationItemListSchema,
  createLocalBusinessSchema,
  createProductItemListSchema,
  createServiceItemListSchema,
  createServiceSchema,
  createWebsiteSchema,
} from "@/lib/seo";

export default function Page() {
  const jsonLd = [
    createLocalBusinessSchema(),
    createWebsiteSchema(),
    createServiceSchema(),
    createProductItemListSchema(),
    createServiceItemListSchema(),
    createLocationItemListSchema(),
    createHomeImageSchema(),
    createBreadcrumbSchema(getPublishedRoute("/")),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <HomePage />
    </>
  );
}
