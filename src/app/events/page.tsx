import EventsPage from "@/features/events/EventsPage";
import JsonLd from "@/components/seo/JsonLd";
import { getPublishedRoute } from "@/data/site-routes";
import { createBreadcrumbSchema, createPageMetadata } from "@/lib/seo";

const route = getPublishedRoute("/events");

export const metadata = createPageMetadata(route);

export default function Events() {
  return (
    <>
      <JsonLd data={createBreadcrumbSchema(route)} />
      <EventsPage />
    </>
  );
}
