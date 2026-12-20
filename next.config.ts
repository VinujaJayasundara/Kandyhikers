import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Year for the footer copyright on prerendered pages; the browser updates it if it has changed since.
  env: { NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()) },
  partialPrefetching: true,
  // Ella Rock was replaced by Little Adam's Peak; keep old links working.
  async redirects() {
    return [
      { source: "/experiences/ella-rock-scenic-hike", destination: "/experiences/little-adams-peak-ella", permanent: true },
      { source: "/experiences/place/ratnapura-gems", destination: "/experiences/type/gems", permanent: true },
    ];
  },
  images: {
    // AVIF is ~30–50% smaller than WebP; browsers without it get WebP.
    formats: ["image/avif", "image/webp"],
    // 60 for full-width hero photos, 75 (default) everywhere else.
    qualities: [60, 75],
    // Keep optimised images for 31 days (default 4 h), so phones rarely wait for a fresh resize.
    minimumCacheTTL: 2678400,
    // Placeholder photography. Remove once real photos live in /public/images.
    // Object form: leaving out `search` allows any query string (?auto=format&w=…).
    // The `new URL(...)` form sets search to "" and rejects every Unsplash URL.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      // Review photos uploaded to Vercel Blob (see src/app/api/review-media). No query strings.
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com", pathname: "/reviews/**", search: "" },
    ],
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
