import { IMG, unsplashImage } from "@/data/images";
import { eventServices, serviceCards } from "@/data/services";

export const siteUrl = "https://abisugarbliss.com";

export const seo = {
  siteName: "AbiSugarBliss",
  title: "AbiSugarBliss — Pure Bliss in Every Bite",
  description:
    "AbiSugarBliss creates custom handcrafted treats in Houston, TX, including chocolate strawberries, dipped pretzels, cake pops, candy apples, gift boxes, and party packs.",
  url: siteUrl,
  locale: "en_US",
  type: "website",
  phone: "+13463297493",
  displayPhone: "(346) 329-7493",
  city: "Houston",
  region: "TX",
  country: "US",
  instagram: "https://instagram.com/abisugarbliss",
  ogImage: unsplashImage(IMG.hero, 1200, 82),
} as const;

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  "@id": `${siteUrl}/#business`,
  name: seo.siteName,
  url: siteUrl,
  description: seo.description,
  telephone: seo.phone,
  image: seo.ogImage,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: seo.city,
    addressRegion: seo.region,
    addressCountry: seo.country,
  },
  areaServed: {
    "@type": "City",
    name: "Houston",
  },
  sameAs: [seo.instagram],
  makesOffer: serviceCards.map((service) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: service.name,
      serviceType: "Custom handcrafted dessert treats",
      areaServed: "Houston, TX",
    },
  })),
} as const;

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: seo.siteName,
  url: siteUrl,
  description: seo.description,
  publisher: {
    "@id": `${siteUrl}/#business`,
  },
} as const;

export const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${siteUrl}/#services`,
  name: "AbiSugarBliss custom treats and event services",
  itemListElement: eventServices.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: service.name,
    description: service.description,
  })),
} as const;
