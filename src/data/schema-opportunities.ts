import type { SchemaOpportunity } from "@/types/seo";

export const schemaOpportunities = [
  {
    pageType: "global",
    schemaType: "LocalBusiness",
    implemented: true,
    purpose: "Identify AbiSugarBliss as a Houston-area local dessert business.",
  },
  {
    pageType: "global",
    schemaType: "WebSite",
    implemented: true,
    purpose: "Connect the website entity to the business entity.",
  },
  {
    pageType: "global",
    schemaType: "ItemList",
    implemented: true,
    purpose: "Expose canonical primary service and target-area page collections.",
  },
  {
    pageType: "service",
    schemaType: "Service",
    implemented: true,
    purpose: "Describe each primary service and its Houston-area coverage.",
  },
  {
    pageType: "location",
    schemaType: "LocalBusiness",
    implemented: true,
    purpose: "Describe area-specific service availability for each target city.",
  },
  {
    pageType: "global",
    schemaType: "ImageObject",
    implemented: true,
    purpose: "Mark up primary page images with URL, dimensions, and descriptive captions.",
  },
  {
    pageType: "global",
    schemaType: "FAQPage",
    implemented: true,
    purpose: "Mark up ordering and customization questions on the FAQ page.",
  },
] as const satisfies readonly SchemaOpportunity[];
