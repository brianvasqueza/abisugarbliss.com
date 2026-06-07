import type { Metadata } from "next";
import { seo } from "@/data/seo";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
};

export const absoluteUrl = (path = "/") => {
  if (path.startsWith("http")) return path;
  return `${seo.url}${path.startsWith("/") ? path : `/${path}`}`;
};

export const createPageMetadata = ({
  title,
  description,
  path,
  image = seo.ogImage,
  type = "website",
}: PageMetadataInput): Metadata => ({
  title,
  description,
  alternates: {
    canonical: path,
  },
  openGraph: {
    title,
    description,
    url: absoluteUrl(path),
    siteName: seo.siteName,
    locale: seo.locale,
    type,
    images: [
      {
        url: image,
        width: 1200,
        height: 630,
        alt: `${seo.siteName} custom dessert treats in Houston, Texas`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
});
