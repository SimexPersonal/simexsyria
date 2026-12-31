import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain files for public_html: `npm run package` builds them.
  output: "export",
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [480, 828, 1200, 1920],
    imageSizes: [160, 320],
  },
  experimental: {
    agentFeedback: true,
    globalNotFound: true,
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
