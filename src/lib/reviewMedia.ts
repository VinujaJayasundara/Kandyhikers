// Server-side storage for review photos/videos.
//
// • Vercel Blob when it's connected (Vercel → Storage → Blob sets BLOB_READ_WRITE_TOKEN).
//   Browsers upload straight to Blob, so big videos never hit the 4.5 MB function limit.
// • data/uploads on disk otherwise (npm run dev / a normal Node server).
// • On Vercel without Blob, uploads are switched off and text-only reviews still work.

import { promises as fs } from "fs";
import path from "path";
import { del } from "@vercel/blob";
import { LOCAL_FILE_RE, LOCAL_MEDIA_PREFIX, MAX_PHOTOS, MAX_VIDEOS, type MediaMode, type ReviewMedia } from "@/data/reviewMedia";

// /*turbopackIgnore*/ marks below: uploads are runtime files, so the build must not trace the project folder.
export const UPLOAD_DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), "data", "uploads");

export function mediaMode(): MediaMode {
  if (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID) return "blob";
  return process.env.VERCEL ? "off" : "local";
}

const BLOB_HOST_RE = /^[a-z0-9-]+\.public\.blob\.vercel-storage\.com$/i;
const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;
const VIDEO_EXT = /\.(mp4|webm|mov)$/i;

/** True if the URL points at a file we stored (never an arbitrary link a visitor typed in). */
function isOurFile(url: string) {
  if (url.startsWith(LOCAL_MEDIA_PREFIX)) return LOCAL_FILE_RE.test(url.slice(LOCAL_MEDIA_PREFIX.length));
  try {
    const u = new URL(url);
    return u.protocol === "https:" && BLOB_HOST_RE.test(u.hostname) && u.pathname.startsWith("/reviews/") && !u.search;
  } catch {
    return false;
  }
}

/** Parses and checks the media JSON sent with the review form. Returns null if anything is off. */
export function parseMedia(raw: string): ReviewMedia[] | null {
  if (!raw) return [];
  let list: unknown;
  try {
    list = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!Array.isArray(list)) return null;
  const out: ReviewMedia[] = [];
  for (const m of list) {
    if (!m || typeof m !== "object") return null;
    const { type, url, width, height } = m as Record<string, unknown>;
    if ((type !== "image" && type !== "video") || typeof url !== "string" || url.length > 500 || !isOurFile(url)) return null;
    if (type === "image" && !IMAGE_EXT.test(new URL(url, "http://x").pathname)) return null;
    if (type === "video" && !VIDEO_EXT.test(new URL(url, "http://x").pathname)) return null;
    const dim = (v: unknown) => (typeof v === "number" && v > 0 && v <= 10000 ? Math.round(v) : undefined);
    out.push({ type, url, width: dim(width), height: dim(height) });
  }
  if (out.filter((m) => m.type === "image").length > MAX_PHOTOS) return null;
  if (out.filter((m) => m.type === "video").length > MAX_VIDEOS) return null;
  return out;
}

/** Removes stored files (used when an admin deletes a review). Errors are logged, not thrown. */
export async function deleteMedia(media: ReviewMedia[] | undefined) {
  for (const m of media ?? []) {
    try {
      if (m.url.startsWith(LOCAL_MEDIA_PREFIX)) {
        const name = m.url.slice(LOCAL_MEDIA_PREFIX.length);
        if (LOCAL_FILE_RE.test(name)) await fs.unlink(path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, name));
      } else if (mediaMode() === "blob") {
        await del(m.url);
      }
    } catch (err) {
      console.error("Could not delete review media", m.url, err);
    }
  }
}
