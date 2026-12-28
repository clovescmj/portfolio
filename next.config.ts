import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Dev server only: lets a phone on the same network open it. Without this Next blocks its
  // own dev resources there and the page never becomes interactive.
  allowedDevOrigins: ["192.168.*.*"],
  // One setting for every image (a `quality` prop isn't needed: the default is coerced to 90).
  // WebP only: Next encodes AVIF at 5/8 of the quality asked for, which smears the small
  // interface text most of these images are made of.
  images: { formats: ["image/webp"], qualities: [90] },
  // /lilian is a standalone static page (public/lilian), shared by link and kept out of search.
  rewrites: async () => [{ source: "/lilian", destination: "/lilian/index.html" }],
  headers: async () => [
    {
      source: "/lilian/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    },
  ],
  // A stray lockfile higher up the tree would otherwise confuse root detection.
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
