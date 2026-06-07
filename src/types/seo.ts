import type { MetadataRoute } from "next";

export type FaqItem = {
  q: string;
  a: string;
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
