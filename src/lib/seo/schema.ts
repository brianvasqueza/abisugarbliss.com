import type { FaqItem, LocationPageDef, PublishedRoute, ServicePageDef } from "@/types/seo";
import { IMG } from "@/data/images";
import { locations } from "@/data/locations";
import { localBusinessDetails, localServices, primaryLocation, serviceAreas } from "@/data/local-seo";
import { seo, siteUrl } from "@/data/seo";
import { services } from "@/data/services";
import { imageMetadata } from "@/lib/images";
import { locationPagePath, servicePagePath } from "@/lib/seo/routes";

const businessId = `${siteUrl}/#business`;

const pageUrl = (path = "/") => `${siteUrl}${path === "/" ? "" : path}`;
const primaryImageId = (path = "/") => `${pageUrl(path)}#primaryimage`;

export const createAreaServedSchema = () =>
  serviceAreas.map((area) => ({
    "@type": area.type,
    name: area.name,
  }));

export const createImageObjectSchema = (
  id: string,
  {
    name,
    pagePath = "/",
  }: {
    name: string;
    pagePath?: string;
  }
) => {
  const image = imageMetadata(id, { siteUrl, fallbackAlt: name });

  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    "@id": primaryImageId(pagePath),
    url: image.url,
    contentUrl: image.url,
    width: image.width,
    height: image.height,
    caption: image.alt,
    name,
    representativeOfPage: true,
  };
};

export const createLocalBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Bakery"],
  "@id": businessId,
  name: localBusinessDetails.name,
  legalName: localBusinessDetails.legalName,
  url: siteUrl,
  description: localBusinessDetails.description,
  telephone: localBusinessDetails.phone,
  image: {
    "@id": primaryImageId(),
  },
  priceRange: localBusinessDetails.priceRange,
  address: {
    "@type": "PostalAddress",
    addressLocality: primaryLocation.city,
    addressRegion: primaryLocation.region,
    addressCountry: primaryLocation.country,
  },
  areaServed: createAreaServedSchema(),
  openingHours: localBusinessDetails.openingHours,
  paymentAccepted: localBusinessDetails.paymentAccepted,
  sameAs: [localBusinessDetails.instagram],
});

export const createWebsiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: seo.siteName,
  url: siteUrl,
  description: seo.description,
  publisher: {
    "@id": businessId,
  },
});

export const createHomeImageSchema = () =>
  createImageObjectSchema(IMG.hero, {
    name: "AbiSugarBliss chocolate covered strawberries and custom dessert treats",
  });

export const createServiceSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${siteUrl}/#custom-dessert-service`,
  name: "Custom dessert treats in Houston, TX",
  description:
    "Custom handcrafted dessert treats, gift boxes, dessert tables, and party packs for Houston celebrations.",
  serviceType: "Custom dessert treats and event dessert catering",
  provider: {
    "@id": businessId,
  },
  areaServed: createAreaServedSchema(),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AbiSugarBliss custom treat services",
    itemListElement: localServices.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.description,
        serviceType: service.serviceType,
        provider: {
          "@id": businessId,
        },
        areaServed: createAreaServedSchema(),
      },
    })),
  },
});

export const createProductItemListSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${siteUrl}/#custom-treat-products`,
  name: "AbiSugarBliss custom dessert products",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Product",
      name: service.name,
      description: service.seoDescription,
      category: "Custom dessert treats",
      url: `${siteUrl}${servicePagePath(service.slug)}`,
      image: imageMetadata(service.heroImage, { siteUrl, fallbackAlt: service.name }).url,
      brand: {
        "@id": businessId,
      },
      offers: {
        "@type": "Offer",
        url: siteUrl,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        areaServed: createAreaServedSchema(),
        seller: {
          "@id": businessId,
        },
      },
    },
  })),
});

export const createServiceItemListSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${siteUrl}/#primary-services`,
  name: "AbiSugarBliss primary services",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: service.name,
    url: `${siteUrl}${servicePagePath(service.slug)}`,
  })),
});

export const createLocationItemListSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${siteUrl}/#target-areas`,
  name: "AbiSugarBliss target service areas",
  itemListElement: locations.map((location, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: location.display,
    url: `${siteUrl}${locationPagePath(location.slug)}`,
  })),
});

export const createFaqSchema = (items: readonly FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${siteUrl}/faq#faq`,
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
});

export const createServicePageSchema = (service: ServicePageDef) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${siteUrl}/services/${service.slug}#service`,
  name: service.name,
  description: service.seoDescription,
  url: `${siteUrl}/services/${service.slug}`,
  serviceType: service.name,
  provider: {
    "@id": `${siteUrl}/#business`,
  },
  image: {
    "@id": primaryImageId(servicePagePath(service.slug)),
  },
  areaServed: createAreaServedSchema(),
});

export const createServicePageImageSchema = (service: ServicePageDef) =>
  createImageObjectSchema(service.heroImage, {
    name: service.name,
    pagePath: servicePagePath(service.slug),
  });

export const createLocationPageSchema = (location: LocationPageDef) => ({
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Bakery"],
  "@id": `${siteUrl}/locations/${location.slug}#business`,
  name: localBusinessDetails.name,
  url: siteUrl,
  description: location.seoDescription,
  telephone: localBusinessDetails.phone,
  image: {
    "@id": primaryImageId(locationPagePath(location.slug)),
  },
  priceRange: localBusinessDetails.priceRange,
  address: {
    "@type": "PostalAddress",
    addressLocality: location.city,
    addressRegion: location.region,
    addressCountry: primaryLocation.country,
  },
  areaServed: [
    { "@type": "City", name: location.city },
    ...createAreaServedSchema(),
  ],
  openingHours: localBusinessDetails.openingHours,
  sameAs: [localBusinessDetails.instagram],
});

export const createLocationPageImageSchema = (location: LocationPageDef) =>
  createImageObjectSchema(IMG.strawberries, {
    name: `${location.display} custom dessert treats`,
    pagePath: locationPagePath(location.slug),
  });

export const createBreadcrumbSchema = (route: PublishedRoute) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${siteUrl}${route.path === "/" ? "" : route.path}#breadcrumb`,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl,
    },
    ...(route.path === "/"
      ? []
      : [
          {
            "@type": "ListItem",
            position: 2,
            name: route.title,
            item: `${siteUrl}${route.path}`,
          },
        ]),
  ],
});
