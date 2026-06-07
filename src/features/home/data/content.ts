import { IMG } from "@/data/images";
import type { CtaCardContent, EventService, OrderStep, ServiceCard } from "@/types/content";

export const serviceCards = [
  { key: "strawberries", img: IMG.strawberries, name: "Chocolate Covered Strawberries", area: "1 / 1 / 3 / 8" },
  { key: "pretzels", img: IMG.pretzels, name: "Chocolate Covered Pretzels", area: "1 / 8 / 2 / 13" },
  { key: "pretzelStick", img: IMG.pretzelStick, name: "Pretzel Sticks", area: "2 / 8 / 3 / 13" },
  { key: "cakePops", img: IMG.cakePops, name: "Cake Pops", area: "3 / 1 / 4 / 5" },
  { key: "candyApples", img: IMG.candyApples, name: "Candy Apples", area: "3 / 5 / 4 / 9" },
  { key: "oreos", img: IMG.oreos, name: "Chocolate Oreos", area: "3 / 9 / 4 / 13" },
  { key: "krispies", img: IMG.krispies, name: "Rice Krispies", area: "4 / 1 / 5 / 7" },
  { key: "giftBox", img: IMG.giftBox, name: "Custom Gift Boxes", area: "4 / 7 / 5 / 13" },
] as const satisfies readonly ServiceCard[];

export const aboutCallout = {
  title: "No Two Orders Are Ever the Same",
  description:
    "Tell us your theme, your colors, your moment — and we'll design something built around your celebration and nothing else. Quinceañera, baby shower, birthday, or wedding. It all starts from scratch.",
  spanishDescription: "Cada dulce, diseñado desde cero para tu ocasión.",
  pills: ["Themed Designs", "Custom Colors", "Any Occasion"],
} as const;

export const giftBoxContent = {
  imageLabel: "Luxury Party Pack",
  eyebrow: "The Gift They'll Never Forget",
  titleLineOne: "Party Packs &",
  titleLineTwo: "Gift Boxes",
  description:
    "A strawberry bouquet that makes her cry happy tears. A themed table that stops every guest in their tracks. A gift box for someone who deserves something beautiful. Whatever the moment — we handcraft it.",
  spanishDescription: "Cajas de regalo y paquetes para fiestas, hechos a mano con amor.",
  features: [
    "Custom themed treat boxes — your colors, your design",
    "Party packs from 10 to 100+ guests",
    "Mix strawberries, cake pops, pretzels, and more",
    "Local delivery · Houston & surrounding areas",
    "50% deposit to secure your date",
  ],
  buttonText: "Start Your Order →",
} as const;

export const eventServices = [
  { icon: "👑", name: "Quinceañeras", description: "The night she's been dreaming of deserves something extraordinary" },
  { icon: "💍", name: "Weddings", description: "Treat tables and strawberry towers your guests will still be talking about" },
  { icon: "🎂", name: "Birthdays", description: "Themed treats that make the birthday table everyone's favorite spot" },
  { icon: "🌸", name: "Baby Showers", description: "Drizzled, themed, and wrapped perfectly for the sweetest arrival" },
  { icon: "✝️", name: "Church Events", description: "Boxed treats and gift sets that sweeten any congregation gathering" },
  { icon: "🏈", name: "Sports & Themed", description: "Team colors, logos, and custom designs — even the chocolate matches" },
  { icon: "💝", name: "Valentine's & Holidays", description: "Seasonal sets for the people on your list who deserve the best" },
  { icon: "🥂", name: "Corporate & Events", description: "Branded treat boxes and custom sets that leave a lasting impression" },
] as const satisfies readonly EventService[];

export const orderSteps = [
  {
    number: "01",
    title: "Tell Us Your Vision",
    body: "Message us on Instagram (@abisugarbliss) or text (346) 329-7493. Include your event date, treat type, quantity, and any theme or color inspo — photos are always welcome.",
    note: undefined,
  },
  {
    number: "02",
    title: "Lock In Your Date",
    body: "Once we've confirmed your details and availability, we'll send payment info. A 50% non-refundable deposit holds your spot. No deposit, no reservation.",
    note: "El 50% del depósito es requerido para confirmar tu orden.",
  },
  {
    number: "03",
    title: "Pick Up or Delivery",
    body: "Your treats will be ready on the confirmed date, packaged and presentation-ready. Pick up locally or add delivery within the Houston area for a small fee.",
    note: undefined,
  },
] as const satisfies readonly OrderStep[];

export const orderCtaContent = {
  imageLabel: "Dessert Flat-lay",
  icon: "🍓",
  title: "Ready to Order?",
  subtitle: "Tell us your vision and we'll handle everything else — from design to final drizzle.",
  spanishSubtitle: "¡Contáctanos y hagamos algo especial juntos!",
  footerNote: "50% non-refundable deposit required to confirm all orders · Delivery available in Houston & surrounding areas",
  cards: [
    { icon: "📞", label: "Call or Text", value: "(346) 329-7493", sub: "Mon–Sat · 9am–7pm · Houston, TX", href: "tel:+13463297493", gold: false },
    { icon: "📩", label: "Instagram", value: "@abisugarbliss", sub: "We reply fast · Respondemos rápido ✦", href: "https://instagram.com/abisugarbliss", gold: false },
    { icon: "📋", label: "Custom Order", value: "Fill Out Order Form →", sub: "For large or custom requests", href: "/contact", gold: true },
  ] satisfies readonly CtaCardContent[],
} as const;
