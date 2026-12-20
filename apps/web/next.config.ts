import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve local WebP assets directly. The multi-service router returns 404 for /_next/image.
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
