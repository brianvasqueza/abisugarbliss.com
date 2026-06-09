import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { locations, getLocation } from "@/data/locations";
import LocationPage from "@/features/locations/LocationPage";
import JsonLd from "@/components/seo/JsonLd";
import {
  locationPagePath,
  createBreadcrumbSchema,
  createLocationPageMetadata,
  createLocationPageImageSchema,
  createLocationPageSchema,
} from "@/lib/seo";

type PageParams = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) return {};
  return createLocationPageMetadata(location);
}

export default async function Page({ params }: PageParams) {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) notFound();

  const breadcrumb = createBreadcrumbSchema({
    path: locationPagePath(location.slug),
    title: location.seoTitle,
    description: location.seoDescription,
    changeFrequency: "monthly",
    priority: 0.75,
  });

  return (
    <>
      <JsonLd data={[createLocationPageSchema(location), createLocationPageImageSchema(location), breadcrumb]} />
      <LocationPage location={location} />
    </>
  );
}
