import { IMG } from "@/data/images";

export const serviceCards = [
  { key: "strawberries", img: IMG.strawberries, name: "Chocolate Covered Strawberries", area: "1 / 1 / 3 / 8" },
  { key: "pretzels", img: IMG.pretzels, name: "Chocolate Covered Pretzels", area: "1 / 8 / 2 / 13" },
  { key: "pretzelStick", img: IMG.pretzelStick, name: "Pretzel Sticks", area: "2 / 8 / 3 / 13" },
  { key: "cakePops", img: IMG.cakePops, name: "Cake Pops", area: "3 / 1 / 4 / 5" },
  { key: "candyApples", img: IMG.candyApples, name: "Candy Apples", area: "3 / 5 / 4 / 9" },
  { key: "oreos", img: IMG.oreos, name: "Chocolate Oreos", area: "3 / 9 / 4 / 13" },
  { key: "krispies", img: IMG.krispies, name: "Rice Krispies", area: "4 / 1 / 5 / 7" },
  { key: "giftBox", img: IMG.giftBox, name: "Custom Gift Boxes", area: "4 / 7 / 5 / 13" },
] as const;

export const aboutCallout = {
  title: "Every Treat, Fully Custom",
  description:
    "From sports themes to quinceañera colors, holiday sets to corporate gifts — we design every treat to match your vision perfectly.",
  spanishDescription: "Cada dulce, completamente personalizado para tu ocasión.",
  pills: ["Themed Designs", "Custom Colors", "Any Occasion"],
} as const;

export const giftBoxContent = {
  imageLabel: "Luxury Party Pack",
  eyebrow: "Perfect For Any Occasion",
  titleLineOne: "Party Packs &",
  titleLineTwo: "Gift Boxes",
  description:
    "Whether you're planning a quinceañera candy table, a birthday party pack, or a luxury gift box for someone special — we put together custom sets that wow every guest.",
  spanishDescription: "Cajas de regalo y paquetes para fiestas, completamente personalizados.",
  features: [
    "Custom themed treat boxes",
    "Party packs for any guest count",
    "Mix & match all treat types",
    "Delivery available · Houston area",
    "50% deposit required to confirm",
  ],
  buttonText: "Build Your Pack →",
} as const;

export const eventServices = [
  { icon: "👑", name: "Quinceañeras", description: "Tu noche merece los dulces más especiales" },
  { icon: "💍", name: "Weddings", description: "Custom treat tables your guests will never forget" },
  { icon: "🎂", name: "Birthdays", description: "Themed treats for every age" },
  { icon: "🌸", name: "Baby Showers", description: "Sweet treats for the sweetest arrival" },
  { icon: "✝️", name: "Church Events", description: "Bringing sweetness to your congregation" },
  { icon: "🏈", name: "Sports & Themed", description: "Team colors, logos, full custom themes" },
  { icon: "💝", name: "Valentine's & Holidays", description: "Seasonal custom sets & gift boxes" },
  { icon: "🥂", name: "Corporate & Events", description: "Impress your clients and guests" },
] as const;

export const orderSteps = [
  {
    number: "01",
    title: "Reach Out",
    body: "Contact us via Instagram DM or phone with your event date, treat type, quantity, and theme/color inspo.",
    note: undefined,
  },
  {
    number: "02",
    title: "Confirm & Deposit",
    body: "A 50% non-refundable deposit is required to secure your order. No deposit, no order.",
    note: "El 50% del depósito es requerido para confirmar tu orden.",
  },
  {
    number: "03",
    title: "Pick Up or Delivery",
    body: "Pick up your order or add delivery for an additional fee within the Houston area.",
    note: undefined,
  },
] as const;

export const orderCtaContent = {
  imageLabel: "Dessert Flat-lay",
  icon: "🍓",
  title: "Ready to Order?",
  subtitle: "Reach out and let's create something beautiful for your next celebration.",
  spanishSubtitle: "¡Contáctanos y hagamos algo especial juntos!",
  footerNote: "50% non-refundable deposit required to confirm all orders · Delivery available for an additional fee",
  cards: [
    { icon: "📞", label: "Call or Text", value: "(346) 329-7493", sub: "Mon–Sat · 9am–7pm", href: "tel:+13463297493", gold: false },
    { icon: "📩", label: "Instagram", value: "@abisugarbliss", sub: "We reply fast · Respondemos rápido ✦", href: "https://instagram.com/abisugarbliss", gold: false },
    { icon: "📋", label: "Custom Order", value: "Fill Out Order Form →", sub: "For large or custom requests", href: "#", gold: true },
  ],
} as const;
