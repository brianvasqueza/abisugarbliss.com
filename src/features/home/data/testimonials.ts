import type { Testimonial } from "@/types/content";

export const testimonials = [
  {
    quote:
      "Los pretzels de chocolate fueron un éxito total en la quinceañera de mi hija. Todos preguntaban de dónde eran. ¡Absolutamente hermosos y deliciosos!",
    name: "Marisela V.",
    event: "Quinceañera · Houston, TX",
  },
  {
    quote:
      "We ordered a full party pack for my son's birthday — cake pops, Oreos, and the pretzel sticks in his team colors. She nailed every single detail. Will order again and again.",
    name: "Jennifer M.",
    event: "Birthday Party · Houston, TX",
  },
  {
    quote:
      "The custom gift boxes were stunning. I gave them as wedding favors and every single guest was impressed. AbiSugarBliss is the real deal.",
    name: "Sofia R.",
    event: "Wedding · Houston, TX",
  },
] as const satisfies readonly Testimonial[];
