// Uploads for review photos/videos.
//
// Blob mode: implements Vercel Blob's client-upload handshake. The browser asks here for a
// short-lived token (only for reviews/… paths, allowed types and sizes) and then sends the file
// straight to Blob storage.
// Local mode: the browser POSTs the raw file here; it's checked and saved to data/uploads.

import { promises as fs } from "fs";
import path from "path";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { mediaMode, UPLOAD_DIR } from "@/lib/reviewMedia";
import {
  IMAGE_TYPES,
  LOCAL_MEDIA_PREFIX,
  PHOTO_UPLOAD_MAX_BYTES,
  VIDEO_MAX_BYTES,
  VIDEO_TYPES,
  extFor,
} from "@/data/reviewMedia";

// At most 20 uploads per 10 minutes per IP (in-memory; resets on restart).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  hits.set(ip, [...recent, now]);
  return recent.length >= 20;
}

const fail = (error: string, status: number) => Response.json({ error }, { status });

/** Checks the first bytes match the claimed type, so a renamed file can't slip through. */
function looksLike(type: string, b: Uint8Array) {
  const ascii = (from: number, to: number) => String.fromCharCode(...b.slice(from, to));
  switch (type) {
    case "image/jpeg":
      return b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
    case "image/png":
      return b[0] === 0x89 && ascii(1, 4) === "PNG";
    case "image/webp":
      return ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP";
    case "video/mp4":
    case "video/quicktime":
      return ascii(4, 8) === "ftyp" || ascii(4, 8) === "moov" || ascii(4, 8) === "mdat" || ascii(4, 8) === "wide";
    case "video/webm":
      return b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3;
    default:
      return false;
  }
}

export async function POST(request: Request) {
  const mode = mediaMode();
  if (mode === "off") return fail("Uploads aren't available right now.", 503);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
  if (limited(ip)) return fail("Too many uploads. Please try again in a few minutes.", 429);

  if (mode === "blob") {
    try {
      const body = (await request.json()) as HandleUploadBody;
      const result = await handleUpload({
        body,
        request,
        onBeforeGenerateToken: async (pathname) => {
          if (!/^reviews\/[\w.-]+$/.test(pathname)) throw new Error("Bad file name");
          const video = /\.(mp4|webm|mov)$/i.test(pathname);
          return {
            allowedContentTypes: video ? VIDEO_TYPES : IMAGE_TYPES,
            maximumSizeInBytes: video ? VIDEO_MAX_BYTES : PHOTO_UPLOAD_MAX_BYTES,
            addRandomSuffix: true,
          };
        },
      });
      return Response.json(result);
    } catch (err) {
      return fail(err instanceof Error ? err.message : "Upload failed", 400);
    }
  }

  // Local mode: raw file body.
  const type = (request.headers.get("content-type") ?? "").split(";")[0].trim();
  if (!extFor[type]) return fail("That file type isn't supported.", 415);
  const max = type.startsWith("video/") ? VIDEO_MAX_BYTES : PHOTO_UPLOAD_MAX_BYTES;
  if (Number(request.headers.get("content-length") ?? 0) > max) return fail("That file is too large.", 413);
  if (!request.body) return fail("No file received.", 400);

  // Read with a hard cap, in case content-length was missing or wrong.
  const chunks: Uint8Array[] = [];
  let size = 0;
  const reader = request.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) {
      await reader.cancel();
      return fail("That file is too large.", 413);
    }
    chunks.push(value);
  }
  const data = Buffer.concat(chunks);
  if (!data.length || !looksLike(type, data.subarray(0, 16))) return fail("That file doesn't look like a valid photo or video.", 415);

  const name = `${crypto.randomUUID()}.${extFor[type]}`;
  await fs.mkdir(/*turbopackIgnore: true*/ UPLOAD_DIR, { recursive: true });
  const tmp = path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, `${name}.tmp`);
  await fs.writeFile(tmp, data);
  await fs.rename(tmp, path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, name));
  return Response.json({ url: `${LOCAL_MEDIA_PREFIX}${name}` });
}
