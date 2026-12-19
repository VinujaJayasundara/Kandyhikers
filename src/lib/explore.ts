// Categories + places, editable at /admin/catalog.
// Same two backends as reviews and seasons: Redis (Upstash) when connected — needed on Vercel —
// otherwise data/explore.json. Until an admin saves, the defaults in exploreDefaults.ts are used.

import { promises as fs } from "fs";
import path from "path";
import { cacheTag } from "next/cache";
import { Redis } from "@upstash/redis";
import { defaultCatalog } from "@/data/exploreDefaults";
import { getTrip, regionsOf } from "@/data/trips";
import { regions } from "@/data/destinations";
import { lite, type Catalog, type CategoryLite, type Place, type PlaceCardData, type PlaceDetails } from "@/data/explore";
import { placeDetails } from "@/data/placeDetails";
import { sampleTrips } from "@/data/sampleTrips";

export const EXPLORE_TAG = "explore";

const REDIS_KEY = "explore";
const redisUrl = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = redisUrl && redisToken ? new Redis({ url: redisUrl, token: redisToken }) : null;

const FILE = path.join(/*turbopackIgnore: true*/ process.cwd(), "data", "explore.json");

const valid = (c: unknown): c is Catalog =>
  !!c && typeof c === "object" && Array.isArray((c as Catalog).categories) && Array.isArray((c as Catalog).places);

async function readStore(): Promise<Catalog> {
  try {
    const saved = redis ? await redis.get<Catalog>(REDIS_KEY) : JSON.parse(await fs.readFile(FILE, "utf8"));
    return valid(saved) ? saved : defaultCatalog;
  } catch {
    return defaultCatalog; // nothing saved yet
  }
}

export async function writeCatalog(catalog: Catalog) {
  if (redis) {
    await redis.set(REDIS_KEY, catalog);
    return;
  }
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(catalog, null, 2), "utf8");
  await fs.rename(tmp, FILE);
}

/** The raw catalog, for the admin editor. Not cached, so edits always start from the latest copy. */
export const readCatalog = readStore;

/** Cached catalog for the public pages. Refreshed when an admin saves (updateTag(EXPLORE_TAG)). */
export async function getCatalog(): Promise<Catalog> {
  "use cache";
  cacheTag(EXPLORE_TAG);
  return readStore();
}

export async function getCategoriesLite(): Promise<CategoryLite[]> {
  return (await getCatalog()).categories.map(lite);
}

/** Card data for a place: fills in image, duration, region and badges from its trip page. */
/** A place's detail-page text: what the admin saved, else the defaults in placeDetails.ts. */
export const detailsOf = (p: Place): PlaceDetails | undefined =>
  p.details === null ? undefined : (p.details ?? placeDetails[p.id]);

export function toPlaceCard(p: Place): PlaceCardData {
  const t = p.trip ? getTrip(p.trip) : undefined;
  const region = p.region ?? (t ? regionsOf(t.destination)[0] : undefined);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { details, ...rest } = p; // details stay on the server; cards only need the link
  return {
    ...rest,
    href: detailsOf(p) ? `/experiences/place/${p.id}` : t ? `/experiences/${t.slug}` : undefined,
    image: p.image ?? t?.images[0],
    duration: p.duration ?? t?.duration,
    region,
    regionLabel: region ? regions[region]?.label : undefined,
    seasonal: Boolean(t?.seasonal),
    tags: t?.hidden?.tags,
  };
}

export async function getPlaceCards(): Promise<PlaceCardData[]> {
  return (await getCatalog()).places.map(toPlaceCard);
}

/** Categories a trip page belongs to: every category with a place that opens this trip. */
export async function categoriesForTrip(slug: string): Promise<CategoryLite[]> {
  const { categories, places } = await getCatalog();
  const ids = new Set(places.filter((p) => p.trip === slug).map((p) => p.category));
  return categories.filter((c) => ids.has(c.id)).map(lite);
}

/** True when changes can be saved (Redis connected, or a writable disk). */
export const canSaveCatalog = Boolean(redis) || !process.env.VERCEL;

/** slug → categories, for trip cards (every category with a place that opens the trip). */
export function tripCategoryMap({ categories, places }: Catalog): Record<string, CategoryLite[]> {
  const out: Record<string, CategoryLite[]> = {};
  for (const c of categories) {
    for (const p of places) {
      if (p.category !== c.id || !p.trip) continue;
      const list = (out[p.trip] ??= []);
      if (!list.some((x) => x.id === c.id)) list.push(lite(c));
    }
  }
  return out;
}

/** Sample trips with their places resolved from the catalog (missing places are skipped). */
export function sampleTripCards({ places }: Catalog) {
  return sampleTrips.map((t) => ({
    ...t,
    places: t.places.flatMap((id) => {
      const p = places.find((x) => x.id === id);
      return p ? [{ id: p.id, name: p.name, category: p.category }] : [];
    }),
  }));
}
