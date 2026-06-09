export const IMG = {
  // ── Real AbiSugarBliss photography ──────────────────────────────────────
  // All taken by client on iPhone 17 Pro Max. DO NOT replace with stock.
  hero:                "/images/real/strawberries-box-roses.jpg",      // 1200×1600 portrait — hero bg
  strawberries:        "/images/real/strawberries-platter.jpg",         // 900×1200 portrait  — platter display
  pretzels:            "/images/real/pretzels-pink-box.jpg",            // 900×1200 portrait  — pretzels in pink box
  pretzelStick:        "/images/real/pink-pretzels-tray.jpg",           // 1200×900 landscape — pretzel sticks tray
  oreos:               "/images/real/oreos-pretzels-box.jpg",           // 972×1200 portrait  — oreos & pretzels box
  giftBox:             "/images/real/gift-box-pink.jpg",                // 1200×900 landscape — pink gift box open
  giftBoxPackaged:     "/images/real/gift-box-packaged.jpg",            // 900×1200 portrait  — sealed gift box
  flatlay:             "/images/real/strawberries-overhead.jpg",        // 900×1200 portrait  — overhead strawberry display
  pinkPretzelsPackaged:"/images/real/pink-pretzels-packaged.jpg",       // 900×1200 portrait  — individually wrapped pretzels
  oreosVariety:        "/images/real/oreos-pretzels-variety.jpg",       // 1200×900 landscape — variety tray display

  // ── Placeholder fills — replace when real photo is available ────────────
  // PRIORITY 1 — Cake pops (used on service page + portfolio grid)
  cakePops:            "/images/online/cakepops-party-display.jpg",
  // PRIORITY 2 — Party pack / strawberry tower (used in gallery)
  partyPack:           "/images/online/strawberries-birthday-tower.jpg",
  // PRIORITY 3 — Rice krispies (used in portfolio grid + gallery)
  krispies:            "/images/online/ricekrispies-pops.jpg",
  // PRIORITY 4 — Valentine/flowers (used in gallery only)
  strawberriesFlowers: "/images/online/strawberries-flowers.jpg",
  // PRIORITY 5 — Dark closeup (used in gallery only)
  strawberriesDark:    "/images/online/strawberries-dark-closeup.jpg",
  // PRIORITY 6 — Strawberries gifting (gallery only)
  strawberriesGifting: "/images/online/strawberries-gifting.jpg",

  // ── Unsplash — needs local real photo ───────────────────────────────────
  // REPLACE: candy apples real photo needed for portfolio grid
  candyApples: "1571115177098-24ec42ed204d",
} as const;

export const IMAGE_ASSETS = {
  [IMG.hero]: {
    width: 1200,
    height: 1600,
    alt: "AbiSugarBliss chocolate covered strawberries in a rose gift box",
  },
  [IMG.strawberries]: {
    width: 900,
    height: 1200,
    alt: "Custom chocolate covered strawberries on a dessert platter",
  },
  [IMG.pretzels]: {
    width: 900,
    height: 1200,
    alt: "Pink chocolate covered pretzels in a gift box",
  },
  [IMG.pretzelStick]: {
    width: 1200,
    height: 900,
    alt: "Pink chocolate covered pretzel sticks on a tray",
  },
  [IMG.oreos]: {
    width: 972,
    height: 1200,
    alt: "Chocolate covered Oreos and pretzels in a dessert box",
  },
  [IMG.giftBox]: {
    width: 1200,
    height: 900,
    alt: "Open pink custom treat gift box",
  },
  [IMG.giftBoxPackaged]: {
    width: 900,
    height: 1200,
    alt: "Packaged custom dessert treat box",
  },
  [IMG.flatlay]: {
    width: 900,
    height: 1200,
    alt: "Overhead AbiSugarBliss chocolate covered strawberry display",
  },
  [IMG.pinkPretzelsPackaged]: {
    width: 900,
    height: 1200,
    alt: "Individually wrapped pink chocolate covered pretzels",
  },
  [IMG.oreosVariety]: {
    width: 1200,
    height: 900,
    alt: "Chocolate covered Oreo and pretzel variety tray",
  },
  [IMG.cakePops]: {
    width: 900,
    height: 1200,
    alt: "Custom cake pops party display",
  },
  [IMG.partyPack]: {
    width: 800,
    height: 1200,
    alt: "Chocolate covered strawberry party tower",
  },
  [IMG.krispies]: {
    width: 1200,
    height: 1200,
    alt: "Custom Rice Krispies dessert pops",
  },
  [IMG.strawberriesFlowers]: {
    width: 800,
    height: 1200,
    alt: "Chocolate covered strawberries with flowers",
  },
  [IMG.strawberriesDark]: {
    width: 800,
    height: 1200,
    alt: "Close-up of chocolate covered strawberries",
  },
  [IMG.strawberriesGifting]: {
    width: 800,
    height: 1200,
    alt: "Chocolate covered strawberries prepared for gifting",
  },
} as const;

export type ImageAssetKey = keyof typeof IMAGE_ASSETS;
