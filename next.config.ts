import type { NextConfig } from "next";

// STATIC_EXPORT=1 npm run build:static makes a plain HTML/CSS/JS site in out/
// for shared hosting (e.g. GoDaddy cPanel). Vercel builds ignore it.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // Thumbnails of our own YouTube films, used until HD stills arrive.
  images: { remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }] },
  // Cache Components and Partial Prefetching are not supported with static exports.
  cacheComponents: !staticExport,
  // Files named *.server.ts (the chatbot API) only exist on Vercel; the static
  // export has no server, so it leaves them out and the chatbot uses built-in answers.
  pageExtensions: staticExport ? ["tsx", "ts", "jsx", "js"] : ["tsx", "ts", "jsx", "js", "server.ts"],
  partialPrefetching: !staticExport,
  ...(staticExport && {
    output: "export" as const,
    trailingSlash: true,
    images: { unoptimized: true, remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }] },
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
