import type { NextConfig } from "next";

// STATIC_EXPORT=1 npm run build:static makes a plain HTML/CSS/JS site in out/
// for shared hosting (e.g. GoDaddy cPanel). Vercel builds ignore it.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // One address per page: /work/ and never also /work. The static build on redonfilms.com works the same way.
  trailingSlash: true,
  // Cache Components and Partial Prefetching are not supported with static exports.
  cacheComponents: !staticExport,
  // Files named *.server.ts only exist on Vercel and *.static.ts only in the static export. The export has
  // no server, so it leaves out the chatbot API, and the chatbot uses built-in answers.
  pageExtensions: staticExport ? ["tsx", "ts", "jsx", "js", "static.ts"] : ["tsx", "ts", "jsx", "js", "server.ts"],
  partialPrefetching: !staticExport,
  ...(staticExport && {
    output: "export" as const,
    // A static site can't resize pictures on request, so scripts/static-images.mjs makes the sizes after the build.
    images: { loader: "custom" as const, loaderFile: "./src/lib/static-image-loader.ts", deviceSizes: [750, 1200, 1920], imageSizes: [384] },
  }),
  // The Lasbela film page was renamed. (Static exports don't support redirects.)
  ...(!staticExport && {
    images: { formats: ["image/avif" as const, "image/webp" as const] },
    // The vercel.app copy is for previews. Only redonfilms.com should appear in search results.
    headers: async () => [
      { source: "/:path*", has: [{ type: "host" as const, value: "(.*)\\.vercel\\.app" }], headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ],
    redirects: async () => [
      { source: "/work/lasbela-connectivity", destination: "/work/connecting-pakistan", permanent: true },
      { source: "/work/jhuggiwala", destination: "/work", permanent: false },
    ],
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
