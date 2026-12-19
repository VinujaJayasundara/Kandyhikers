// Season dates for seasonal trips (e.g. the Kataragama Pada Yatra), set by an admin at /admin/seasons.
//
// Same two backends as reviews: Redis (Upstash) when its env vars are set — needed on Vercel —
// otherwise data/seasons.json.

import { promises as fs } from "fs";
import path from "path";
import { cacheTag } from "next/cache";
import { Redis } from "@upstash/redis";
import type { Season } from "@/data/seasons";

export const SEASONS_TAG = "seasons";

const REDIS_KEY = "seasons";
const redisUrl = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = redisUrl && redisToken ? new Redis({ url: redisUrl, token: redisToken }) : null;

const FILE = path.join(process.cwd(), "data", "seasons.json");

type Store = Record<string, Season>; // trip slug → season

async function readStore(): Promise<Store> {
  if (redis) return (await redis.get<Store>(REDIS_KEY)) ?? {};
  try {
    const parsed = JSON.parse(await fs.readFile(FILE, "utf8"));
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {}; // no file yet = no seasons set
  }
}

async function writeStore(store: Store) {
  if (redis) {
    await redis.set(REDIS_KEY, store);
    return;
  }
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(store, null, 2), "utf8");
  await fs.rename(tmp, FILE);
}

/** All seasons set by the admin. Cached until an admin changes one. */
export async function getSeasons(): Promise<Store> {
  "use cache";
  cacheTag(SEASONS_TAG);
  return readStore();
}

export async function getSeason(slug: string): Promise<Season | null> {
  return (await getSeasons())[slug] ?? null;
}

/** Set (or clear, with null) a trip's season. */
export async function setSeason(slug: string, season: Season | null) {
  const store = await readStore();
  if (season) store[slug] = season;
  else delete store[slug];
  await writeStore(store);
}

/** True when season dates can be saved (Redis connected, or a writable disk). */
export const canSaveSeasons = Boolean(redis) || !process.env.VERCEL;
