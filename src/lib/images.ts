import { IMAGE_ASSETS } from "@/data/images";

type ImageSourceOptions = {
  width?: number;
  quality?: number;
  siteUrl?: string;
};

type ImageMetadataOptions = ImageSourceOptions & {
  fallbackAlt?: string;
};

export const isLocalImage = (src: string) => src.startsWith("/");

export const unsplashImage = (id: string, w = 1000, q = 82) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=${q}&auto=format&fit=crop`;

export const imageSource = (id: string, { width = 1000, quality = 82 }: ImageSourceOptions = {}) =>
  isLocalImage(id) ? id : unsplashImage(id, width, quality);

export const absoluteImageSource = (
  id: string,
  { width = 1200, quality = 82, siteUrl }: ImageSourceOptions = {}
) => {
  const src = imageSource(id, { width, quality });

  if (src.startsWith("http")) return src;
  if (!siteUrl) return src;

  return `${siteUrl}${src}`;
};

export const getImageAsset = (id: string) => IMAGE_ASSETS[id as keyof typeof IMAGE_ASSETS];

export const imageMetadata = (
  id: string,
  { width = 1200, quality = 82, siteUrl, fallbackAlt = "AbiSugarBliss custom dessert treats" }: ImageMetadataOptions = {}
) => {
  const asset = getImageAsset(id);

  return {
    url: absoluteImageSource(id, { width, quality, siteUrl }),
    width: asset?.width ?? width,
    height: asset?.height ?? 630,
    alt: asset?.alt ?? fallbackAlt,
  };
};
