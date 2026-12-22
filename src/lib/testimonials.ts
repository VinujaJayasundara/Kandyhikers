// Server-side storage for traveller testimonials.
//
// Two backends, picked automatically:
// • Redis (Upstash) when its env vars are set — use this on Vercel, where the
//   filesystem is read-only. Add it in Vercel → Storage → Upstash for Redis;
//   that sets KV_REST_API_URL / KV_REST_API_TOKEN (UPSTASH_REDIS_REST_* also work).
// • data/testimonials.json otherwise — fine for `npm run dev` / a normal Node server.
//
// In Redis mode, reviews already in data/testimonials.json at build time are
// shown too (bundled as seed data), so nothing collected locally is lost.

import { promises as fs } from "fs";
import path from "path";
import { cacheTag } from "next/cache";
import { Redis } from "@upstash/redis";
import seed from "../../data/testimonials.json";
import type { ReviewMedia } from "@/data/reviewMedia";
import { deleteMedia } from "./reviewMedia";

export interface Testimonial {
  id: string;
  trip?: string; // trip slug; empty = general review
  name: string;
  country?: string;
  rating: number; // 1–5
  message: string;
  createdAt: string; // ISO
  approved: boolean;
  deleted?: boolean; // Redis mode: removed by an admin (kept as a tombstone)
  media?: ReviewMedia[]; // optional photos / one video
}

/**
 * New reviews show on the site straight away; an admin can hide or delete them at /admin/reviews.
 * Set REVIEW_APPROVAL=on to make new reviews wait for approval there instead.
 */
export const REQUIRE_APPROVAL = process.env.REVIEW_APPROVAL === "on";

export const TESTIMONIALS_TAG = "testimonials";

/* ───────── Redis backend ───────── */
const REDIS_KEY = "testimonials";
const redisUrl = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = redisUrl && redisToken ? new Redis({ url: redisUrl, token: redisToken }) : null;

/* ───────── File backend ───────── */
const FILE = path.join(process.cwd(), "data", "testimonials.json");

async function readFile(): Promise<Testimonial[]> {
  try {
    const parsed = JSON.parse(await fs.readFile(FILE, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return []; // missing or unreadable file = no testimonials yet
  }
}

async function writeFile(all: Testimonial[]) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(all, null, 2), "utf8");
  await fs.rename(tmp, FILE); // atomic replace, so a crash never leaves half a file
}

async function appendToFile(entry: Testimonial) {
  await writeFile([...(await readFile()), entry]);
}

/* ───────── Public API ───────── */
async function readAll(): Promise<Testimonial[]> {
  if (!redis) return readFile();
  const stored = (await redis.lrange<Testimonial>(REDIS_KEY, 0, -1)).filter((t) => t && typeof t === "object");
  // Later entries win, so an admin's edit (pushed as a new copy) replaces the original.
  const byId = new Map<string, Testimonial>();
  for (const t of [...(seed as Testimonial[]), ...stored]) byId.set(t.id, t);
  return [...byId.values()].filter((t) => !t.deleted);
}

/** Every review including unapproved ones, newest first. Not cached: for the admin page. */
export async function getAllTestimonialsForAdmin(): Promise<Testimonial[]> {
  return (await readAll()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/** Approve, hide (unapprove) or delete one review. Returns false if it wasn't found. */
export async function moderateTestimonial(id: string, action: "approve" | "hide" | "delete"): Promise<boolean> {
  const change = (t: Testimonial): Testimonial =>
    action === "delete" ? { ...t, deleted: true, approved: false } : { ...t, approved: action === "approve" };

  if (!redis) {
    const all = await readFile();
    const i = all.findIndex((t) => t.id === id);
    if (i < 0) return false;
    if (action === "delete") await deleteMedia(all[i].media);
    const next = action === "delete" ? all.filter((t) => t.id !== id) : all.map((t, j) => (j === i ? change(t) : t));
    await writeFile(next);
    return true;
  }

  const current = (await readAll()).find((t) => t.id === id);
  if (!current) return false;
  if (action === "delete") await deleteMedia(current.media);
  const stored = await redis.lrange<Testimonial>(REDIS_KEY, 0, -1);
  const i = stored.findIndex((t) => t && typeof t === "object" && t.id === id);
  // Replace in place when it's in Redis; reviews bundled from the JSON seed get an overriding copy.
  if (i >= 0) await redis.lset(REDIS_KEY, i, change(current));
  else await redis.rpush(REDIS_KEY, change(current));
  return true;
}

/** Approved testimonials, newest first. Cached until a new one is added. */
export async function getTestimonials(trip?: string): Promise<Testimonial[]> {
  "use cache";
  cacheTag(TESTIMONIALS_TAG);
  const all = await readAll();
  return all
    .filter((t) => t.approved && (!trip || t.trip === trip))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function saveTestimonial(t: Omit<Testimonial, "id" | "createdAt" | "approved">) {
  const entry: Testimonial = {
    ...t,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    approved: !REQUIRE_APPROVAL,
  };
  if (redis) await redis.rpush(REDIS_KEY, entry); // atomic append, safe with concurrent visitors
  else await appendToFile(entry);
  return entry;
}

/** True when reviews can be saved (Redis connected, or running somewhere with a writable disk). */
export const canSaveTestimonials = Boolean(redis) || !process.env.VERCEL;
