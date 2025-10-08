import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Commented out static export for dynamic routes
  // output: 'export',
  // trailingSlash: true,
  images: {
    unoptimized: true
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  /* config options here */
};

export default nextConfig;
