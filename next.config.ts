import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  // A stray lockfile higher up the tree would otherwise confuse root detection.
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
