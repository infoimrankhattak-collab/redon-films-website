import type { NextConfig } from "next";

// STATIC_EXPORT=1 npm run build:static makes a plain HTML/CSS/JS site in out/
// for shared hosting (e.g. GoDaddy cPanel). Vercel builds ignore it.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // Cache Components and Partial Prefetching are not supported with static exports.
  cacheComponents: !staticExport,
  partialPrefetching: !staticExport,
  ...(staticExport && {
    output: "export" as const,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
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
