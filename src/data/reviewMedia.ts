// Limits and types for photos/videos attached to reviews. Client-safe (no server imports).

export type ReviewMedia = {
  type: "image" | "video";
  url: string;
  width?: number; // images only, for layout without jumps
  height?: number;
};

/** "blob": Vercel Blob (direct browser upload). "local": data/uploads on this server. "off": no uploads possible. */
export type MediaMode = "blob" | "local" | "off";

export const MAX_PHOTOS = 4;
export const MAX_VIDEOS = 1;
/** Photos are resized in the browser to this longest side before upload (also strips location data). */
export const PHOTO_MAX_SIDE = 1600;
/** Original photo files above this are refused before resizing (protects phones from huge files). */
export const PHOTO_MAX_BYTES = 25 * 1024 * 1024;
/** After resizing, a photo is far smaller; this is the server-side ceiling. */
export const PHOTO_UPLOAD_MAX_BYTES = 5 * 1024 * 1024;
/** Largest upload (after compression, or the original when the browser can't compress). */
export const VIDEO_MAX_BYTES = 80 * 1024 * 1024;
/** Original videos up to this size are accepted when the browser can shrink them first. */
export const VIDEO_PICK_MAX_BYTES = 600 * 1024 * 1024;
/** Videos are re-encoded in the browser to this longest side (720p) and bitrate before upload. */
export const VIDEO_MAX_SIDE = 1280;
export const VIDEO_BITRATE = 2_000_000;
export const VIDEO_MAX_SECONDS = 120;

export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"];

export const extFor: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov",
};

/** Where locally stored files are served from. */
export const LOCAL_MEDIA_PREFIX = "/api/review-media/";
export const LOCAL_FILE_RE = /^[0-9a-f-]{36}\.(jpg|png|webp|mp4|webm|mov)$/;
