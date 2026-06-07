export const unsplashImage = (id: string, w = 1000, q = 82) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=${q}&auto=format&fit=crop`;
