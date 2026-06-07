import type { LocalArea, LocalProduct } from "@/types/seo";
import { eventServices, serviceCards } from "@/features/home/data/content";

export const primaryLocation = {
  city: "Houston",
  region: "TX",
  country: "US",
  countryName: "United States",
  display: "Houston, Texas",
} as const;

export const serviceAreas = [
  { name: "Houston", type: "City" },
  { name: "Katy", type: "City" },
  { name: "Pearland", type: "City" },
  { name: "Sugar Land", type: "City" },
  { name: "Pasadena", type: "City" },
  { name: "Missouri City", type: "City" },
  { name: "Cypress", type: "AdministrativeArea" },
  { name: "The Heights", type: "Neighborhood" },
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

export const localProducts = serviceCards.map((service): LocalProduct => ({
  name: service.name,
  description: `${service.name} handcrafted for custom Houston celebrations, dessert tables, gift boxes, and party packs.`,
  category: "Custom dessert treats",
}));

export const localServices = [
  ...eventServices.map((service) => ({
    name: service.name,
    description: service.description,
    serviceType: "Custom event dessert catering",
  })),
  {
    name: "Custom Dessert Treats",
    description:
      "Made-to-order chocolate-covered strawberries, pretzels, cake pops, candy apples, Rice Krispies, Oreos, gift boxes, and party packs in Houston, TX.",
    serviceType: "Custom dessert treats",
  },
] as const;
