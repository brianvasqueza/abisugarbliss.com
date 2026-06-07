import type { FaqItem } from "@/types/seo";

export const faqs = [
  {
    q: "How do I place an order?",
    a: "Message us on Instagram (@abisugarbliss) or call/text (346) 329-7493. Let us know your event date, what type of treats you want, roughly how many, and any theme or color inspo. A photo of your decor is always a great starting point.",
  },
  {
    q: "Is a deposit required?",
    a: "Yes — a 50% non-refundable deposit is required to hold your date and confirm your order. The remaining balance is due before pickup or delivery. Without the deposit, your date isn't reserved.",
  },
  {
    q: "How far in advance should I order?",
    a: "At least 2 weeks before your event for most orders. If you're ordering around Valentine's Day, Mother's Day, Christmas, or a busy quinceañera weekend, reach out 3–4 weeks ahead. Popular dates fill up fast.",
  },
  {
    q: "What should I include in my first message?",
    a: "Your event date, treat type (strawberries, pretzels, cake pops, etc.), how many you need, your theme or color palette — photos from Pinterest or your party planner work great — and whether you need pickup or delivery.",
  },
  {
    q: "Do you deliver?",
    a: "Yes — we deliver within Houston and the surrounding areas. Pricing depends on your location and order size. Just mention it when you reach out and we'll include the details in your quote.",
  },
  {
    q: "Can I pick up my order?",
    a: "Absolutely. Pickup is always an option. Once your order is confirmed, we'll coordinate a time and location that works for both of us.",
  },
  {
    q: "What can be customized?",
    a: "Just about everything — the chocolate color, drizzle, packaging, and mix of treat types. Send us your inspiration photos and we'll figure out the rest. If you can describe it, we can usually make it.",
  },
  {
    q: "What events do you serve?",
    a: "Quinceañeras, weddings, birthdays, baby showers, church events, corporate gatherings, sports themes, Valentine's Day — and everything in between. If people are celebrating, we're ready to sweeten the occasion.",
  },
  {
    q: "Do you ship?",
    a: "We don't ship — AbiSugarBliss is a Houston-based business and our treats are made fresh for each order. Everything is available for local pickup or delivery within Houston and the surrounding area only.",
  },
  {
    q: "What is your minimum order?",
    a: "It depends on the treat type and your occasion. Some orders start as small as a dozen pieces. Just reach out with what you have in mind and we'll tell you what works.",
  },
] as const satisfies readonly FaqItem[];
