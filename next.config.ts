import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Client-only static PWA, see docs/adr/0001-client-only-static-pwa.md
  output: "export",
  trailingSlash: true,
  // "" at a domain root, e.g. "/cash_counter" on a GitHub project page (set by the deploy workflow).
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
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
