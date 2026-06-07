export type NavigationItem = {
  label: string;
  targetId: string;
  href?: string;
};

export type ServiceCard = {
  key: string;
  img: string;
  name: string;
  area: string;
};

export type EventService = {
  icon: string;
  name: string;
  description: string;
};

export type OrderStep = {
  number: string;
  title: string;
  body: string;
  note?: string;
};

export type CtaCardContent = {
  icon: string;
  label: string;
  value: string;
  sub: string;
  href: string;
  gold?: boolean;
};

export type GalleryImage = {
  id: string;
  label: string;
  height: number;
};

export type Testimonial = {
  quote: string;
  name: string;
  event: string;
};
