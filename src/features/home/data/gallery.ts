import { IMG } from "@/data/images";
import type { GalleryImage } from "@/types/content";

export const galleryImages = [
  { id: IMG.strawberries,         label: "Chocolate Covered Strawberries", height: 320 },
  { id: IMG.cakePops,             label: "Cake Pops",                       height: 240 },
  { id: IMG.pretzels,             label: "Pink Chocolate Pretzels",          height: 280 },
  { id: IMG.pinkPretzelsPackaged, label: "Packaged Pink Pretzels",           height: 360 },
  { id: IMG.partyPack,            label: "Birthday Strawberry Tower",        height: 250 },
  { id: IMG.giftBox,              label: "Custom Gift Box",                  height: 300 },
  { id: IMG.oreos,                label: "Oreos & Pretzel Box",              height: 230 },
  { id: IMG.strawberriesGifting,  label: "Strawberry Gift Box",              height: 340 },
  { id: IMG.krispies,             label: "Rice Krispie Pops",                height: 260 },
  { id: IMG.strawberriesFlowers,  label: "Valentine Strawberries",           height: 300 },
  { id: IMG.pretzelStick,         label: "Pretzel Sticks",                   height: 240 },
  { id: IMG.flatlay,              label: "Strawberry Platter",               height: 330 },
] as const satisfies readonly GalleryImage[];
