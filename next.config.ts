import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Client-only static PWA, see docs/adr/0001-client-only-static-pwa.md
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
