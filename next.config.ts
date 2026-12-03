import type { NextConfig } from "next";

const productImageBaseUrl = process.env.PRODUCT_IMAGE_BASE_URL;

if (!productImageBaseUrl) {
  throw new Error("PRODUCT_IMAGE_BASE_URL is required.");
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [new URL(`${productImageBaseUrl.replace(/\/$/, "")}/**`)],
  },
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
