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
    "Tell us your theme, your colors, the moment — and we build something that belongs there. Not a template. Not a repeat. Yours, from scratch, for that one celebration.",
  spanishDescription: "Cada dulce, diseñado desde cero para tu ocasión.",
  pills: ["Themed Designs", "Custom Colors", "Any Occasion"],
} as const;

export const giftBoxContent = {
  imageLabel: "Sealed custom gift box of chocolate-dipped treats — AbiSugarBliss Houston TX",
  eyebrow: "The Gift They'll Never Forget",
  titleLineOne: "Party Packs &",
  titleLineTwo: "Gift Boxes",
  description:
    "A strawberry bouquet that earns a gasp when the lid comes off. A themed table that stops every guest before they find a seat. A gift box for someone who deserves something that looks like it was made just for them — because it was.",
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
  { icon: "👑", name: "Quinceañeras", description: "The night she's been dreaming about deserves treats as beautiful as she is" },
  { icon: "💍", name: "Weddings", description: "Strawberry towers and themed treat tables your guests won't stop talking about" },
  { icon: "🎂", name: "Birthdays", description: "Custom treats that make the birthday table the first place everyone goes" },
  { icon: "🌸", name: "Baby Showers", description: "Soft themes, perfect drizzle, and packaging that photographs beautifully" },
  { icon: "✝️", name: "Church Events", description: "Boxed treats and gift sets that sweeten any gathering, large or small" },
  { icon: "🏈", name: "Sports & Themed", description: "Team colors, custom designs — even the chocolate matches the jersey" },
  { icon: "💝", name: "Valentine's & Holidays", description: "Seasonal collections for the people who deserve something truly special" },
  { icon: "🥂", name: "Corporate & Events", description: "Branded treat boxes that leave a lasting impression well after the event ends" },
] as const satisfies readonly EventService[];

export const orderSteps = [
  {
    number: "01",
    title: "Share Your Vision",
    body: "DM us on Instagram (@abisugarbliss) or text (346) 329-7493. Tell us your event date, treat type, quantity, and any theme or color inspiration. A photo of your decor or invites works perfectly.",
    note: undefined,
  },
  {
    number: "02",
    title: "Lock In Your Date",
    body: "We'll confirm your details and availability, then send payment info. A 50% deposit secures your spot on the calendar — without it, your date stays open.",
    note: "El 50% del depósito es requerido para confirmar tu orden.",
  },
  {
    number: "03",
    title: "Pick Up or Delivery",
    body: "Your treats arrive presentation-ready on the confirmed date — packaged and themed down to the last detail. Pick up locally or add delivery within the Houston area.",
    note: undefined,
  },
] as const satisfies readonly OrderStep[];

export const orderCtaContent = {
  imageLabel: "Overhead display of custom chocolate-dipped strawberries — AbiSugarBliss Houston",
  icon: "🍓",
  title: "Ready to Order?",
  subtitle: "Tell us what you're celebrating and we'll handle everything — from design to delivery.",
  spanishSubtitle: "¡Contáctanos y hagamos algo especial juntos!",
  footerNote: "50% deposit required to confirm your date · Full balance due before pickup or delivery · Serving Houston & surrounding areas",
  cards: [
    { icon: "📞", label: "Call or Text", value: "(346) 329-7493", sub: "Mon–Sat · 9am–7pm · Houston, TX", href: "tel:+13463297493", gold: false },
    { icon: "📩", label: "Instagram", value: "@abisugarbliss", sub: "We reply fast · Respondemos rápido ✦", href: "https://instagram.com/abisugarbliss", gold: false },
    { icon: "📋", label: "Custom Order", value: "Fill Out Order Form →", sub: "For large orders & custom requests", href: "/contact#inquiry-form", gold: true },
  ] satisfies readonly CtaCardContent[],
} as const;
