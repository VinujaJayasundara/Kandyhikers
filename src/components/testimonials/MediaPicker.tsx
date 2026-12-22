"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, Loader2, Video, X, AlertCircle } from "lucide-react";
import {
  IMAGE_TYPES,
  MAX_PHOTOS,
  MAX_VIDEOS,
  PHOTO_MAX_BYTES,
  PHOTO_MAX_SIDE,
  VIDEO_BITRATE,
  VIDEO_MAX_BYTES,
  VIDEO_MAX_SECONDS,
  VIDEO_MAX_SIDE,
  VIDEO_PICK_MAX_BYTES,
  VIDEO_TYPES,
  extFor,
  type MediaMode,
  type ReviewMedia,
} from "@/data/reviewMedia";

type Item = {
  id: string;
  type: "image" | "video";
  preview: string; // object URL for the thumbnail
  status: "compressing" | "uploading" | "done" | "error";
  progress: number; // 0–100
  error?: string;
  media?: ReviewMedia;
};

const MB = (n: number) => `${Math.round(n / 1024 / 1024)} MB`;

/** Resize to PHOTO_MAX_SIDE and re-encode as JPEG. Drawing to a canvas also drops EXIF (incl. GPS location). */
async function shrinkPhoto(file: File) {
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, PHOTO_MAX_SIDE / Math.max(bmp.width, bmp.height));
  const width = Math.round(bmp.width * scale);
  const height = Math.round(bmp.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff"; // transparent PNGs get a white background, not black
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(bmp, 0, 0, width, height);
  bmp.close();
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.82));
  if (!blob) throw new Error("Couldn't read that photo.");
  return { blob, width, height };
}

const even = (n: number) => Math.max(2, Math.round(n / 2) * 2);

/**
 * Re-encode a video to 720p MP4 (H.264 + AAC) in the browser, so uploads are small and play everywhere.
 * Returns null when this browser can't encode video, or when the result wouldn't be smaller: the original is used then.
 */
async function shrinkVideo(file: File, onProgress: (p: number) => void): Promise<Blob | null> {
  if (typeof VideoEncoder === "undefined") return null;
  try {
    const mb = await import("mediabunny");
    const input = new mb.Input({ source: new mb.BlobSource(file), formats: mb.ALL_FORMATS });
    const output = new mb.Output({ format: new mb.Mp4OutputFormat({ fastStart: "in-memory" }), target: new mb.BufferTarget() });
    const conversion = await mb.Conversion.init({
      input,
      output,
      video: (track) => {
        const scale = Math.min(1, VIDEO_MAX_SIDE / Math.max(track.displayWidth, track.displayHeight));
        return {
          width: even(track.displayWidth * scale),
          height: even(track.displayHeight * scale),
          fit: "contain",
          codec: "avc",
          frameRate: 30,
          quality: new mb.Quality({ bitrate: VIDEO_BITRATE }),
          forceTranscode: true,
        };
      },
      audio: { codec: "aac", numberOfChannels: 2, quality: new mb.Quality({ bitrate: 128_000 }) },
    });
    if (!conversion.isValid) return null;
    conversion.onProgress = (p) => onProgress(p * 100);
    await conversion.execute();
    const buf = output.target.buffer;
    if (!buf || buf.byteLength >= file.size) return null;
    return new Blob([buf], { type: "video/mp4" });
  } catch (err) {
    console.warn("Video compression failed, uploading the original", err);
    return null;
  }
}

/** Video length in seconds, or null if the browser can't read it (then only the size limit applies). */
function videoSeconds(file: File) {
  return new Promise<number | null>((resolve) => {
    const v = document.createElement("video");
    const url = URL.createObjectURL(file);
    const done = (s: number | null) => {
      URL.revokeObjectURL(url);
      resolve(s);
    };
    v.preload = "metadata";
    v.onloadedmetadata = () => done(Number.isFinite(v.duration) ? v.duration : null);
    v.onerror = () => done(null);
    v.src = url;
  });
}

/** Local mode: POST the raw file with progress. */
function uploadLocal(body: Blob, type: string, onProgress: (p: number) => void) {
  return new Promise<string>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/review-media");
    xhr.setRequestHeader("Content-Type", type);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress((e.loaded / e.total) * 100);
    xhr.onload = () => {
      let json: { url?: string; error?: string } = {};
      try {
        json = JSON.parse(xhr.responseText);
      } catch {}
      if (xhr.status === 200 && json.url) resolve(json.url);
      else reject(new Error(json.error ?? "Upload failed."));
    };
    xhr.onerror = () => reject(new Error("Upload failed. Check your connection."));
    xhr.send(body);
  });
}

/** Blob mode: upload straight to Vercel Blob (loaded only when needed). */
async function uploadBlob(body: Blob, type: string, onProgress: (p: number) => void) {
  const { upload } = await import("@vercel/blob/client");
  const res = await upload(`reviews/review.${extFor[type]}`, body, {
    access: "public",
    handleUploadUrl: "/api/review-media",
    contentType: type,
    multipart: body.size > 8 * 1024 * 1024,
    onUploadProgress: ({ percentage }) => onProgress(percentage),
  });
  return res.url;
}

/**
 * Optional photos (up to 4) and one video for a review. Writes the uploaded files as JSON into a
 * hidden `media` input, and reports `busy` while anything is still uploading.
 */
export function MediaPicker({ mode, onBusyChange }: { mode: MediaMode; onBusyChange: (busy: boolean) => void }) {
  const [items, setItems] = useState<Item[]>([]);
  const [notice, setNotice] = useState("");
  const photoInput = useRef<HTMLInputElement>(null);
  const videoInput = useRef<HTMLInputElement>(null);
  const previews = useRef(new Set<string>());

  const photos = items.filter((i) => i.type === "image").length;
  const videos = items.filter((i) => i.type === "video").length;
  const busy = items.some((i) => i.status === "uploading" || i.status === "compressing");

  useEffect(() => onBusyChange(busy), [busy, onBusyChange]);
  // Free thumbnail memory when the form goes away.
  useEffect(() => {
    const set = previews.current;
    return () => set.forEach((u) => URL.revokeObjectURL(u));
  }, []);

  const patch = (id: string, p: Partial<Item>) => setItems((list) => list.map((i) => (i.id === id ? { ...i, ...p } : i)));

  const start = async (file: File, type: "image" | "video") => {
    const id = crypto.randomUUID();
    const preview = URL.createObjectURL(file);
    previews.current.add(preview);
    setItems((list) => [...list, { id, type, preview, status: type === "video" ? "compressing" : "uploading", progress: 0 }]);
    try {
      let body: Blob = file;
      let contentType = file.type;
      let dims: { width?: number; height?: number } = {};
      if (type === "image") {
        const s = await shrinkPhoto(file);
        body = s.blob;
        contentType = "image/jpeg";
        dims = { width: s.width, height: s.height };
      } else {
        const small = await shrinkVideo(file, (progress) => patch(id, { progress }));
        if (small) {
          body = small;
          contentType = "video/mp4";
        }
        if (body.size > VIDEO_MAX_BYTES) throw new Error(`Still over ${MB(VIDEO_MAX_BYTES)}. Try a shorter clip.`);
        patch(id, { status: "uploading", progress: 0 });
      }
      const send = mode === "blob" ? uploadBlob : uploadLocal;
      const url = await send(body, contentType, (progress) => patch(id, { progress }));
      patch(id, { status: "done", progress: 100, media: { type, url, ...dims } });
    } catch (err) {
      patch(id, { status: "error", error: err instanceof Error ? err.message : "Upload failed." });
    }
  };

  const pickPhotos = (files: FileList | null) => {
    setNotice("");
    const room = MAX_PHOTOS - photos;
    const list = [...(files ?? [])];
    if (list.length > room) setNotice(`You can add up to ${MAX_PHOTOS} photos.`);
    for (const f of list.slice(0, room)) {
      if (!IMAGE_TYPES.includes(f.type)) {
        setNotice("Please choose JPG, PNG or WebP photos.");
        continue;
      }
      if (f.size > PHOTO_MAX_BYTES) {
        setNotice(`Each photo must be under ${MB(PHOTO_MAX_BYTES)}.`);
        continue;
      }
      start(f, "image");
    }
  };

  const pickVideo = async (files: FileList | null) => {
    setNotice("");
    const f = files?.[0];
    if (!f) return;
    if (!VIDEO_TYPES.includes(f.type)) return setNotice("Please choose an MP4, WebM or MOV video.");
    const limit = typeof VideoEncoder === "undefined" ? VIDEO_MAX_BYTES : VIDEO_PICK_MAX_BYTES;
    if (f.size > limit) return setNotice(`Videos must be under ${MB(limit)}.`);
    const secs = await videoSeconds(f);
    if (secs !== null && secs > VIDEO_MAX_SECONDS + 1) return setNotice(`Videos can be up to ${VIDEO_MAX_SECONDS / 60} minutes long.`);
    start(f, "video");
  };

  const remove = (id: string) => setItems((list) => list.filter((i) => i.id !== id));

  if (mode === "off") return null;

  const value = JSON.stringify(items.filter((i) => i.status === "done").map((i) => i.media));
  const btn =
    "inline-flex items-center gap-2 rounded-full border border-field bg-paper px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div>
      <input type="hidden" name="media" value={value} />
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className={btn} onClick={() => photoInput.current?.click()} disabled={photos >= MAX_PHOTOS}>
          <Camera className="h-4 w-4" aria-hidden /> Add photos
        </button>
        <button type="button" className={btn} onClick={() => videoInput.current?.click()} disabled={videos >= MAX_VIDEOS}>
          <Video className="h-4 w-4" aria-hidden /> Add a video
        </button>
        <input
          ref={photoInput}
          type="file"
          accept={IMAGE_TYPES.join(",")}
          multiple
          hidden
          onChange={(e) => {
            pickPhotos(e.target.files);
            e.target.value = "";
          }}
        />
        <input
          ref={videoInput}
          type="file"
          accept={VIDEO_TYPES.join(",")}
          hidden
          onChange={(e) => {
            pickVideo(e.target.files);
            e.target.value = "";
          }}
        />
      </div>
      <p className="mt-2 text-xs text-muted">
        Optional. Up to {MAX_PHOTOS} photos and 1 video (up to {VIDEO_MAX_SECONDS / 60} min). Photos and videos are
        made smaller before upload, and photo location data is removed.
      </p>
      {notice && (
        <p role="alert" className="mt-2 text-xs text-red-700">
          {notice}
        </p>
      )}

      {items.length > 0 && (
        <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
          {items.map((i) => (
            <li key={i.id} className="relative aspect-square overflow-hidden rounded-xl bg-line">
              {i.type === "image" ? (
                // eslint-disable-next-line @next/next/no-img-element -- local preview of the visitor's own file
                <img src={i.preview} alt="" className="h-full w-full object-cover" />
              ) : (
                <video src={i.preview} muted playsInline preload="metadata" className="h-full w-full object-cover" />
              )}
              {i.type === "video" && (
                <span className="absolute left-1.5 top-1.5 rounded-full bg-ink/80 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Video</span>
              )}
              {(i.status === "uploading" || i.status === "compressing") && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-ink/55 text-xs font-semibold text-white">
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                  <span aria-live="polite">
                    {i.status === "compressing" ? "Shrinking " : ""}
                    {Math.round(i.progress)}%
                  </span>
                </div>
              )}
              {i.status === "error" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-red-900/75 p-2 text-center text-[11px] font-semibold text-white">
                  <AlertCircle className="h-5 w-5" aria-hidden />
                  {i.error}
                </div>
              )}
              <button
                type="button"
                onClick={() => remove(i.id)}
                className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-ink shadow hover:bg-white"
                aria-label={i.type === "image" ? "Remove photo" : "Remove video"}
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
