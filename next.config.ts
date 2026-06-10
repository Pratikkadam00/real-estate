import type { NextConfig } from "next";

const isDevelopment = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  images: {
    unoptimized: isDevelopment,
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86_400
  }
};

export default nextConfig;
