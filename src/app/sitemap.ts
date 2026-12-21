import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { trips } from "@/data/trips";
import { posts } from "@/data/journal";
import { detailsOf, getCatalog } from "@/lib/explore";

// The list of pages Google should index. Tours, places, topics and journal posts are read from
// the same data the pages use, so new ones are added here automatically.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { categories, places } = await getCatalog();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly", lastModified?: string) => ({
    url: `${site.url}${path}`,
    priority,
    changeFrequency,
    ...(lastModified && { lastModified }),
  });

  return [
    page("", 1, "weekly"),
    page("/experiences", 0.9, "weekly"),
    page("/destinations", 0.8),
    page("/about", 0.7),
    page("/contact", 0.7),
    page("/guide", 0.7),
    page("/journal", 0.6, "weekly"),
    ...trips.map((t) => page(`/experiences/${t.slug}`, 0.9)),
    ...categories.map((c) => page(`/experiences/type/${c.id}`, 0.7)),
    ...places.filter((p) => detailsOf(p)).map((p) => page(`/experiences/place/${p.id}`, 0.7)),
    ...posts.map((p) => page(`/journal/${p.slug}`, 0.5, "yearly", p.updated ?? p.date)),
    page("/terms", 0.2, "yearly"),
    page("/cancellation-policy", 0.2, "yearly"),
    page("/privacy", 0.2, "yearly"),
    page("/photo-credits", 0.1, "yearly"),
  ];
}
