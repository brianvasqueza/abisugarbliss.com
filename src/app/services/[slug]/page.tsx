import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { services, getService } from "@/data/services";
import ServicePage from "@/features/services/ServicePage";
import JsonLd from "@/components/seo/JsonLd";
import {
  createBreadcrumbSchema,
  createServicePageMetadata,
  createServicePageImageSchema,
  createServicePageSchema,
  servicePagePath,
} from "@/lib/seo";

type PageParams = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return createServicePageMetadata(service);
}

export default async function Page({ params }: PageParams) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const breadcrumb = createBreadcrumbSchema({
    path: servicePagePath(service.slug),
    title: service.seoTitle,
    description: service.seoDescription,
    changeFrequency: "monthly",
    priority: 0.8,
  });

  return (
    <>
      <JsonLd data={[createServicePageSchema(service), createServicePageImageSchema(service), breadcrumb]} />
      <ServicePage service={service} />
    </>
  );
}
