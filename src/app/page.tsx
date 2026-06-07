import HomePage from "@/features/home/HomePage";
import JsonLd from "@/components/seo/JsonLd";
import { getPublishedRoute } from "@/data/site-routes";
import {
  createBreadcrumbSchema,
  createLocalBusinessSchema,
  createProductItemListSchema,
  createServiceSchema,
  createWebsiteSchema,
} from "@/lib/seo/schema";

export default function Page() {
  const jsonLd = [
    createLocalBusinessSchema(),
    createWebsiteSchema(),
    createServiceSchema(),
    createProductItemListSchema(),
    createBreadcrumbSchema(getPublishedRoute("/")),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <HomePage />
    </>
  );
}
