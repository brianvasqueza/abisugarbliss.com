import AboutPage from "@/features/about/AboutPage";
import JsonLd from "@/components/seo/JsonLd";
import { getPublishedRoute } from "@/data/site-routes";
import { createBreadcrumbSchema, createPageMetadata } from "@/lib/seo";

const route = getPublishedRoute("/about");

export const metadata = createPageMetadata(route);

export default function About() {
  return (
    <>
      <JsonLd data={createBreadcrumbSchema(route)} />
      <AboutPage />
    </>
  );
}
