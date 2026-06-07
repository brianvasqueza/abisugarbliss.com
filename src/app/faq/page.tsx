import FaqPage from "@/features/faq/FaqPage";
import JsonLd from "@/components/seo/JsonLd";
import { faqs } from "@/features/faq/data/faqs";
import { getPublishedRoute } from "@/data/site-routes";
import { createPageMetadata } from "@/lib/seo/metadata";
import { createBreadcrumbSchema, createFaqSchema } from "@/lib/seo/schema";

const route = getPublishedRoute("/faq");

export const metadata = createPageMetadata(route);

export default function Faq() {
  const jsonLd = [createFaqSchema(faqs), createBreadcrumbSchema(route)];

  return (
    <>
      <JsonLd data={jsonLd} />
      <FaqPage />
    </>
  );
}
