export const IMG = {
  hero: "1481391319762-47dff72954d9",
  strawberries: "1488477181946-6428a0291777",
  pretzels: "1558326567-98ae2405596b",
  pretzelStick: "1612203985729-70726954388c",
  cakePops: "1535141192574-5d4897c12636",
  candyApples: "1571115177098-24ec42ed204d",
  oreos: "1606890737304-57a1ca8a5b62",
  krispies: "1551024601-bec78aea704b",
  giftBox: "1549007994-cb92caebd54b",
  partyPack: "1464349095431-e9a21285b5f3",
  flatlay: "1519869325930-281384150729",
  macarons: "1558961363-fa8fdf82db35",
  dripCake: "1565958011703-44f9829ba187",
  cupcakes: "1486427944299-d1955d23e34d",
  cookies: "1499636136210-6f4ee915583e",
  truffles: "1481391319762-47dff72954d9",
} as const;

export const unsplashImage = (id: string, w = 1000, q = 82) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=${q}&auto=format&fit=crop`;
