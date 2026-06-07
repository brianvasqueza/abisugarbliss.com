import { IMG } from "@/data/images";
import { unsplashImage } from "@/lib/images";

export const siteUrl = "https://abisugarbliss.com";

export const seo = {
  siteName: "AbiSugarBliss",
  title: "AbiSugarBliss — Pure Bliss in Every Bite",
  description:
    "AbiSugarBliss makes custom handcrafted treats in Houston, TX — chocolate-covered strawberries, dipped pretzels, cake pops, candy apples, gift boxes, and party packs for birthdays, quinceañeras, weddings, and more.",
  url: siteUrl,
  locale: "en_US",
  type: "website",
  phone: "+13463297493",
  displayPhone: "(346) 329-7493",
  city: "Houston",
  region: "TX",
  country: "US",
  instagram: "https://instagram.com/abisugarbliss",
  ogImage: IMG.hero.startsWith("/") ? `${siteUrl}${IMG.hero}` : unsplashImage(IMG.hero, 1200, 82),
} as const;
