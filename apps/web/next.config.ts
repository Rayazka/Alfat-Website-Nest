import type { NextConfig } from "next";

if (process.env.NODE_ENV === "production") {
  const api = process.env.NEXT_PUBLIC_API_URL;
  if (!api || new URL(api).origin !== api || !/^https?:/.test(api)) {
    throw new Error("NEXT_PUBLIC_API_URL harus berupa origin API tanpa slash akhir");
  }
}

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
