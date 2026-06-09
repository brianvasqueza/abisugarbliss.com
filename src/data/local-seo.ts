import type { LocalArea, LocalProduct } from "@/types/seo";
import { locations } from "@/data/locations";
import { services } from "@/data/services";

export const primaryLocation = {
  city: "Houston",
  region: "TX",
  country: "US",
  countryName: "United States",
  display: "Houston, Texas",
} as const;

export const serviceAreas = [
  ...locations.map((location) => ({
    name: location.city,
    type: "City" as const,
  })),
] as const satisfies readonly LocalArea[];

export const localBusinessDetails = {
  name: "AbiSugarBliss",
  legalName: "AbiSugarBliss",
  description:
    "AbiSugarBliss makes custom handcrafted treats in Houston, TX — chocolate-covered strawberries, dipped pretzels, cake pops, candy apples, gift boxes, and party packs for birthdays, quinceañeras, weddings, and more.",
  phone: "+13463297493",
  displayPhone: "(346) 329-7493",
  instagram: "https://instagram.com/abisugarbliss",
  priceRange: "$$",
  openingHours: ["Mo-Sa 09:00-19:00"],
  paymentAccepted: ["Cash", "Zelle", "Card"],
} as const;

export const localProducts = services.map((service): LocalProduct => ({
  name: service.name,
  description: service.seoDescription,
  category: "Custom dessert treats",
}));

export const localServices = services.map((service) => ({
  name: service.name,
  description: service.seoDescription,
  serviceType: service.name,
}));
