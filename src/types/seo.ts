import type { MetadataRoute } from "next";

export type FaqItem = {
  q: string;
  a: string;
};

export type ServicePageDef = {
  slug: string;
  name: string;
  shortName: string;
  keyword: string;
  secondaryKeywords: readonly string[];
  heroTitle: string;
  heroEyebrow: string;
  heroSub: string;
  tagline: string;
  description: string;
  spanishNote?: string;
  heroImage: string;
  features: readonly string[];
  seoTitle: string;
  seoDescription: string;
};

export type LocationPageDef = {
  slug: string;
  city: string;
  region: string;
  display: string;
  keyword: string;
  secondaryKeywords: readonly string[];
  heroSub: string;
  tagline: string;
  description: string;
  spanishNote?: string;
  neighborhoods: readonly string[];
  deliveryNote: string;
  seoTitle: string;
  seoDescription: string;
};

export type PublishedRoute = {
  path: string;
  title: string;
  description: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

export type FutureRoute = {
  slug: string;
  title: string;
  description: string;
  published: boolean;
};

export type CitySeoTarget = FutureRoute & {
  city: string;
  region: string;
};

export type ServiceSeoTarget = FutureRoute & {
  serviceType: string;
};

export type BlogSeoTarget = FutureRoute & {
  category: string;
};

export type LocalArea = {
  name: string;
  type: "City" | "AdministrativeArea" | "Neighborhood";
};

export type LocalProduct = {
  name: string;
  description: string;
  category: string;
};

export type SeoLink = {
  label: string;
  href: string;
  anchorText: string;
  title?: string;
};

export type InternalLinkGroup = {
  label: string;
  links: readonly SeoLink[];
};

export type LocalKeywordTarget = {
  slug: string;
  path: string;
  pageType: "service" | "location";
  primaryKeyword: string;
  secondaryKeywords: readonly string[];
};

export type ServiceLocationKeywordTarget = {
  serviceSlug: string;
  locationSlug: string;
  serviceName: string;
  city: string;
  path: string;
  supportingPath: string;
  primaryKeyword: string;
  supportingKeywords: readonly string[];
};

export type SchemaOpportunity = {
  pageType: "global" | "service" | "location";
  schemaType: string;
  implemented: boolean;
  purpose: string;
};
