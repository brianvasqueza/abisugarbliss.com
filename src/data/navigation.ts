import type { NavigationItem } from "@/types/content";

export const navigationLinks = [
  { label: "Treats", targetId: "treats" },
  { label: "Events", targetId: "events" },
  { label: "Gift Boxes", targetId: "gift-boxes" },
  { label: "Order", targetId: "order" },
] as const satisfies readonly NavigationItem[];

export const footerLinks = [
  { label: "Treats", targetId: "treats" },
  { label: "Gift Boxes", targetId: "gift-boxes" },
  { label: "Events", targetId: "events", href: "/events" },
  { label: "How to Order", targetId: "how-to-order", href: "/order" },
  { label: "Gallery", targetId: "gallery", href: "/gallery" },
  { label: "About", targetId: "about", href: "/about" },
  { label: "FAQ", targetId: "faq", href: "/faq" },
  { label: "Contact", targetId: "order", href: "/contact" },
] as const satisfies readonly NavigationItem[];

export const socialLinks = ["Instagram", "Facebook", "TikTok"] as const;
