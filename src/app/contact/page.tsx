import ContactPage from "@/features/contact/ContactPage";
import JsonLd from "@/components/seo/JsonLd";
import { getPublishedRoute } from "@/data/site-routes";
import { createBreadcrumbSchema, createPageMetadata } from "@/lib/seo";

const route = getPublishedRoute("/contact");

export const metadata = createPageMetadata(route);

export default function Contact() {
  return (
    <>
      <JsonLd data={createBreadcrumbSchema(route)} />
      <ContactPage />
    </>
  );
}
