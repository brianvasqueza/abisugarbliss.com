import type { BlogSeoTarget, CitySeoTarget, PublishedRoute, ServiceSeoTarget } from "@/types/seo";
import { services } from "@/data/services";
import { locations } from "@/data/locations";

export const publishedRoutes = [
  {
    path: "/",
    title: "AbiSugarBliss — Pure Bliss in Every Bite",
    description:
      "AbiSugarBliss makes custom handcrafted treats in Houston, TX — chocolate-covered strawberries, dipped pretzels, cake pops, candy apples, gift boxes, and party packs for birthdays, quinceañeras, weddings, and more.",
    changeFrequency: "monthly",
    priority: 1,
  },
  {
    path: "/about",
    title: "Our Story",
    description:
      "Meet the Houston treat maker behind AbiSugarBliss. Custom chocolate strawberries, cake pops, pretzels, and gift boxes — handcrafted for birthdays, quinceañeras, weddings, and more.",
    changeFrequency: "yearly",
    priority: 0.7,
  },
  {
    path: "/gallery",
    title: "Gallery",
    description:
      "Browse real orders from AbiSugarBliss — custom chocolate strawberries, cake pops, dipped pretzels, and gift boxes, handcrafted in Houston, TX for real celebrations.",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/events",
    title: "Events & Catering",
    description:
      "AbiSugarBliss crafts custom treats for quinceañeras, weddings, birthdays, baby showers, and more. Based in Houston, TX — serving the city's biggest celebrations.",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/order",
    title: "How to Order",
    description:
      "Ordering from AbiSugarBliss is simple — reach out with your vision, confirm with a deposit, and pick up or get delivery in Houston. Fully custom treats in 3 steps.",
    changeFrequency: "yearly",
    priority: 0.8,
  },
  {
    path: "/contact",
    title: "Contact",
    description:
      "Reach AbiSugarBliss via Instagram DM, phone, or text — we typically reply within a few hours. Based in Houston, TX, Mon–Sat 9am–7pm.",
    changeFrequency: "yearly",
    priority: 0.9,
  },
  {
    path: "/faq",
    title: "FAQ",
    description:
      "Questions about ordering from AbiSugarBliss? Find answers about deposits, delivery, customization, lead times, and more — all in one place.",
    changeFrequency: "yearly",
    priority: 0.6,
  },
] as const satisfies readonly PublishedRoute[];

export const servicePageTargets = services.map((s) => ({
  slug: s.slug,
  title: s.seoTitle,
  description: s.seoDescription,
  published: true,
  serviceType: s.name,
})) satisfies readonly ServiceSeoTarget[];

export const cityPageTargets = locations.map((l) => ({
  slug: l.slug,
  title: l.seoTitle,
  description: l.seoDescription,
  published: true,
  city: l.city,
  region: l.region,
})) satisfies readonly CitySeoTarget[];

export const blogPostTargets = [] as const satisfies readonly BlogSeoTarget[];

export type PublishedPath = (typeof publishedRoutes)[number]["path"];

export const getPublishedRoute = (path: PublishedPath) => {
  const route = publishedRoutes.find((item) => item.path === path);
  if (!route) throw new Error(`Published route is not registered: ${path}`);
  return route;
};

export const futureRouteCollections = {
  cities: cityPageTargets,
  services: servicePageTargets,
  blogPosts: blogPostTargets,
} as const;
