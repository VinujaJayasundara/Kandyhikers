"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";

/**
 * Wraps a picture so a click opens it full screen. Close with ✕, Escape or a tap outside the picture.
 * `children` is the picture as shown on the page; `src`/`alt` are used for the large view.
 */
export function ZoomImage({ src, alt, width, height, children }: { src: string; alt: string; width: number; height: number; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="group relative block w-full cursor-zoom-in text-left"
        aria-label={`Open larger: ${alt}`}
      >
        {children}
        <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-ink/75 px-3 py-1.5 text-xs font-semibold text-white opacity-90 transition-opacity group-hover:opacity-100">
          <Maximize2 className="h-3.5 w-3.5" aria-hidden /> View larger
        </span>
      </button>

      <dialog
        ref={dialog}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={alt}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-black/85"
      >
        <div className="flex h-full w-full items-center justify-center p-3 sm:p-8" onClick={(e) => e.target === e.currentTarget && close()}>
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="100vw"
            className="h-auto max-h-full w-auto max-w-full rounded-2xl object-contain"
          />
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="fixed right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-ink shadow-lg"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>
      </dialog>
    </>
  );
}
