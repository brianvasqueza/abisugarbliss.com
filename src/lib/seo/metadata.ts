import type { Metadata } from "next";
import { IMG } from "@/data/images";
import { seo } from "@/data/seo";
import type { LocationPageDef, ServicePageDef } from "@/types/seo";
import { imageMetadata } from "@/lib/images";
import { locationPagePath, servicePagePath } from "@/lib/seo/routes";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  keywords?: readonly string[];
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
  imageAlt = `${seo.siteName} custom dessert treats in Houston, Texas`,
  imageWidth = 1200,
  imageHeight = 630,
  keywords,
  type = "website",
}: PageMetadataInput): Metadata => {
  const metadataTitle = title.includes(seo.siteName) ? { absolute: title } : title;

  return {
    title: metadataTitle,
    description,
    keywords: keywords ? [...keywords] : undefined,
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
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
};

export const createServicePageMetadata = (service: ServicePageDef): Metadata =>
  createPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: servicePagePath(service.slug),
    image: imageMetadata(service.heroImage, { siteUrl: seo.url, fallbackAlt: service.name }).url,
    imageAlt: imageMetadata(service.heroImage, { fallbackAlt: service.name }).alt,
    imageWidth: imageMetadata(service.heroImage).width,
    imageHeight: imageMetadata(service.heroImage).height,
    keywords: [service.keyword, ...service.secondaryKeywords],
  });

export const createLocationPageMetadata = (location: LocationPageDef): Metadata =>
  createPageMetadata({
    title: location.seoTitle,
    description: location.seoDescription,
    path: locationPagePath(location.slug),
    image: imageMetadata(IMG.strawberries, { siteUrl: seo.url, fallbackAlt: location.display }).url,
    imageAlt: imageMetadata(IMG.strawberries, { fallbackAlt: location.display }).alt,
    imageWidth: imageMetadata(IMG.strawberries).width,
    imageHeight: imageMetadata(IMG.strawberries).height,
    keywords: [location.keyword, ...location.secondaryKeywords],
  });

const rootImage = imageMetadata(IMG.hero, { siteUrl: seo.url });

export const createRootMetadata = (): Metadata => ({
  metadataBase: new URL(seo.url),
  title: {
    default: seo.title,
    template: `%s | ${seo.siteName}`,
  },
  applicationName: seo.siteName,
  authors: [{ name: seo.siteName, url: seo.url }],
  creator: seo.siteName,
  publisher: seo.siteName,
  description: seo.description,
  keywords: [
    "custom dessert treats Houston TX",
    "chocolate covered strawberries Houston",
    "cake pops Houston",
    "custom treat boxes Houston",
    "dessert tables Houston",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: seo.url,
    siteName: seo.siteName,
    locale: seo.locale,
    type: seo.type,
    images: [
      {
        url: rootImage.url,
        width: rootImage.width,
        height: rootImage.height,
        alt: rootImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [seo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: false,
  },
  category: "food",
});
