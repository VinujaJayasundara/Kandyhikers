import Image from "next/image";
import type { GuestPhoto } from "@/data/guests";

/**
 * Photos with past guests. `masonry` keeps each photo's shape (About page);
 * the default crops to an even 4:3 grid (home page preview).
 */
export function GuestWall({ photos, masonry = false }: { photos: GuestPhoto[]; masonry?: boolean }) {
  return (
    <ul
      data-reveal-children
      className={
        masonry
          ? "columns-2 gap-3 md:columns-3 lg:columns-4 [&>li]:mb-3"
          : "grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4"
      }
    >
      {photos.map((p) => (
        <li
          key={p.src}
          className={`group relative overflow-hidden rounded-[var(--radius-panel)] bg-card ${masonry ? "break-inside-avoid" : "aspect-[4/3]"}`}
        >
          <Image
            src={p.src}
            alt={`Kandy Hikers guests: ${p.caption}`}
            width={p.width}
            height={p.height}
            sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
            className={`w-full transition-transform duration-500 group-hover:scale-[1.03] ${masonry ? "h-auto" : "h-full object-cover"}`}
          />
          <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-3 pb-2.5 pt-8 text-xs font-semibold text-white sm:text-sm">
            {p.caption}
          </p>
        </li>
      ))}
    </ul>
  );
}
