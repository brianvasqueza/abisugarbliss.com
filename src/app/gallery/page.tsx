import GalleryPage from "@/features/gallery/GalleryPage";
import JsonLd from "@/components/seo/JsonLd";
import { getPublishedRoute } from "@/data/site-routes";
import { createBreadcrumbSchema, createPageMetadata } from "@/lib/seo";

const route = getPublishedRoute("/gallery");

export const metadata = createPageMetadata(route);

export default function Gallery() {
  return (
    <>
      <JsonLd data={createBreadcrumbSchema(route)} />
      <GalleryPage />
    </>
  );
}
