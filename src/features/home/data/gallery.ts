import { IMG } from "@/data/images";
import type { GalleryImage } from "@/types/content";

export const galleryImages = [
  { id: IMG.strawberries,         label: "Hand-dipped chocolate strawberries arranged on a platter — custom treats by AbiSugarBliss Houston",          height: 320 },
  { id: IMG.cakePops,             label: "Themed cake pops with custom chocolate coating and decorations — Houston TX event treats",                    height: 240 },
  { id: IMG.pretzels,             label: "Pink chocolate-dipped pretzels in a decorative gift box — custom treats for celebrations Houston TX",         height: 280 },
  { id: IMG.pinkPretzelsPackaged, label: "Individually wrapped pink chocolate pretzels packaged for a party — AbiSugarBliss Houston",                  height: 360 },
  { id: IMG.partyPack,            label: "Chocolate-covered strawberry tower for a birthday celebration — custom desserts Houston TX",                  height: 250 },
  { id: IMG.giftBox,              label: "Open pink gift box filled with custom chocolate-dipped treats — AbiSugarBliss Houston TX",                    height: 300 },
  { id: IMG.oreos,                label: "Chocolate-dipped Oreos and pretzels arranged in a themed gift box — custom desserts Houston",                 height: 230 },
  { id: IMG.strawberriesGifting,  label: "Chocolate strawberries in a presentation gift box — custom treat gifts for events Houston TX",                height: 340 },
  { id: IMG.krispies,             label: "Decorated Rice Krispie pops with themed chocolate coating — custom party treats Houston TX",                  height: 260 },
  { id: IMG.strawberriesFlowers,  label: "Valentine's Day chocolate strawberries with flower arrangement — seasonal custom treats Houston",              height: 300 },
  { id: IMG.pretzelStick,         label: "Pink chocolate-dipped pretzel sticks on a decorative display tray — AbiSugarBliss Houston TX",               height: 240 },
  { id: IMG.flatlay,              label: "Overhead arrangement of custom chocolate-dipped strawberries — AbiSugarBliss dessert table Houston",           height: 330 },
] as const satisfies readonly GalleryImage[];
