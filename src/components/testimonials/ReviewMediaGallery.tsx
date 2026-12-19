"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ReviewMedia } from "@/data/reviewMedia";

/** Photos as thumbnails that open a lightbox; a video plays inline. */
export function ReviewMediaGallery({ media, name }: { media: ReviewMedia[]; name: string }) {
  const photos = media.filter((m) => m.type === "image");
  const video = media.find((m) => m.type === "video");
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (d: number) => setIndex((i) => (i + d + photos.length) % photos.length);
  const current = photos[index];

  return (
    <div className="mt-4 space-y-2">
      {video && (
        <video
          src={video.url}
          controls
          playsInline
          preload="metadata"
          className="aspect-video w-full rounded-xl bg-ink object-contain"
          aria-label={`Video from ${name}`}
        />
      )}
      {photos.length > 0 && (
        <ul className="grid grid-cols-4 gap-2">
          {photos.map((p, i) => (
            <li key={p.url}>
              <button
                type="button"
                onClick={() => open(i)}
                className="relative block aspect-square w-full overflow-hidden rounded-lg bg-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss"
                aria-label={`Open photo ${i + 1} of ${photos.length} from ${name}`}
              >
                <Image src={p.url} alt="" fill sizes="96px" className="object-cover transition-transform hover:scale-105" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {photos.length > 0 && (
        <dialog
          ref={dialog}
          aria-label={`Photos from ${name}`}
          onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
          className="m-auto max-h-[92vh] max-w-[min(92vw,1100px)] bg-transparent p-0 backdrop:bg-ink/85"
        >
          {current && (
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element -- full-size view of an already-resized upload */}
              <img
                src={current.url}
                alt={`Photo ${index + 1} of ${photos.length} from ${name}`}
                width={current.width}
                height={current.height}
                className="max-h-[92vh] w-auto rounded-xl object-contain"
              />
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow"
                aria-label="Close"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden />
                  </button>
                </>
              )}
            </div>
          )}
        </dialog>
      )}
    </div>
  );
}
