import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// Lets search engines crawl every public page, keeps the admin pages and APIs out of search,
// and points them at the sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
