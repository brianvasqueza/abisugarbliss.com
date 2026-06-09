/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/favicon.ico",
        destination: "/icon.svg",
        permanent: false,
      },
    ];
  },
  images: {
    // Serve AVIF first (50% smaller than WebP), then WebP, then JPEG fallback
    formats: ["image/avif", "image/webp"],
    // Cache optimized images for 30 days (default is 60s — far too short for product photos)
    minimumCacheTTL: 2592000,
    // Device sizes cover mobile (390), tablet (768), laptop (1280), desktop (1920)
    deviceSizes: [390, 640, 768, 1080, 1280, 1920],
    // Image sizes for fill/responsive images inside containers
    imageSizes: [256, 384, 512, 768, 1024],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-*",
      },
    ],
  },
};

export default nextConfig;
