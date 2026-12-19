// Serves locally stored review photos/videos (data/uploads). Not used with Vercel Blob,
// where files have their own public URLs. Supports Range requests so videos can seek.

import { createReadStream, promises as fs } from "fs";
import path from "path";
import { Readable } from "stream";
import { UPLOAD_DIR } from "@/lib/reviewMedia";
import { LOCAL_FILE_RE } from "@/data/reviewMedia";

const TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  mp4: "video/mp4",
  webm: "video/webm",
  mov: "video/quicktime",
};

export async function GET(request: Request, ctx: RouteContext<"/api/review-media/[file]">) {
  const { file } = await ctx.params;
  if (!LOCAL_FILE_RE.test(file)) return new Response("Not found", { status: 404 });
  const full = path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, file);

  let size: number;
  try {
    size = (await fs.stat(full)).size;
  } catch {
    return new Response("Not found", { status: 404 });
  }

  const headers: Record<string, string> = {
    "Content-Type": TYPES[file.split(".").pop()!],
    "Cache-Control": "public, max-age=31536000, immutable", // names are random and never reused
    "X-Content-Type-Options": "nosniff",
    "Accept-Ranges": "bytes",
  };

  const range = request.headers.get("range")?.match(/^bytes=(\d*)-(\d*)$/);
  if (range) {
    const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start >= size || start > end) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    }
    const stream = Readable.toWeb(createReadStream(full, { start, end })) as ReadableStream;
    return new Response(stream, {
      status: 206,
      headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1) },
    });
  }

  const stream = Readable.toWeb(createReadStream(full)) as ReadableStream;
  return new Response(stream, { headers: { ...headers, "Content-Length": String(size) } });
}
