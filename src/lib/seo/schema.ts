import type { FaqItem } from "@/types/seo";
import type { PublishedRoute } from "@/types/seo";
import { localBusinessDetails, localProducts, localServices, primaryLocation, serviceAreas } from "@/data/local-seo";
import { seo, siteUrl } from "@/data/seo";

const businessId = `${siteUrl}/#business`;

export const createAreaServedSchema = () =>
  serviceAreas.map((area) => ({
    "@type": area.type,
    name: area.name,
  }));

export const createLocalBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Bakery"],
  "@id": businessId,
  name: localBusinessDetails.name,
  legalName: localBusinessDetails.legalName,
  url: siteUrl,
  description: localBusinessDetails.description,
  telephone: localBusinessDetails.phone,
  image: seo.ogImage,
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
  itemListElement: localProducts.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Product",
      name: product.name,
      description: product.description,
      category: product.category,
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
