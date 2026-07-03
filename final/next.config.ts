import type { NextConfig } from "next";

/**
 * Central Next.js configuration.
 * Kept intentionally small — every option here should earn its place.
 * As the site grows past 100 pages, add: images.remotePatterns for a
 * headless CMS/CDN, redirects()/rewrites() for legacy URL support,
 * and headers() for security policy tuning.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
