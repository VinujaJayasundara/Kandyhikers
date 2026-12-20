import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { colorOf, type Catalog } from "@/data/explore";
import { CategoryIcon } from "./CategoryIcon";

/** Grid of coloured category tiles, each opening its category page. */
export function CategoryTiles({ catalog }: { catalog: Catalog }) {
  return (
    // Each tile fades in slowly, one after another, as the grid scrolls into view.
    <ul data-reveal-children="slow" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
      {catalog.categories.map((c) => {
        const hex = colorOf(c);
        const count = catalog.places.filter((p) => p.category === c.id).length;
        return (
          <li key={c.id}>
            <Link
              href={`/experiences/type/${c.id}`}
              data-frost
              className="contours group relative flex h-full min-h-36 flex-col justify-between overflow-hidden rounded-[var(--radius-panel)] p-4 text-white transition-transform duration-300 hover:-translate-y-1 sm:min-h-44 sm:p-6"
              style={{ background: `linear-gradient(135deg, ${hex}, color-mix(in oklab, ${hex} 70%, black))` }}
            >
              <span className="flex items-start justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <CategoryIcon icon={c.icon} className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-5 w-5 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </span>
              <span className="mt-6 block">
                <span className="block font-display text-base font-extrabold uppercase leading-tight sm:text-xl">{c.name}</span>
                <span className="mt-1 line-clamp-2 hidden text-xs text-white/85 sm:block">{c.tagline}</span>
                <span className="mt-1.5 block text-[11px] font-semibold uppercase tracking-wider text-white/80">
                  {count} {count === 1 ? "place" : "places"}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Large topic cards for /experiences: photo (first place with one), category colour, icon,
 * tagline and the first few places inside. Each opens the topic page.
 */
export function TopicCards({ catalog, images }: { catalog: Catalog; images: Record<string, string | undefined> }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
      {catalog.categories.map((c) => {
        const hex = colorOf(c);
        const inside = catalog.places.filter((p) => p.category === c.id);
        const img = images[c.id];
        return (
          <li key={c.id}>
            <Link
              href={`/experiences/type/${c.id}`}
              data-frost
              className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-panel)] bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[16/9] overflow-hidden" style={{ backgroundColor: hex }}>
                {img ? (
                  <Image
                    src={img}
                    alt=""
                    data-reveal="slow"
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  // No photo yet: map lines and a large icon instead.
                  <div className="absolute inset-0 flex items-start justify-end p-6" aria-hidden>
                    <div className="absolute inset-0 bg-[url('/patterns/contours.svg')] bg-[length:420px] bg-center opacity-20 [filter:brightness(0)_invert(1)]" />
                    <CategoryIcon icon={c.icon} className="relative h-16 w-16 text-white/35" />
                  </div>
                )}
                <div
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(to top, color-mix(in oklab, ${hex} 92%, black) 8%, color-mix(in oklab, ${hex} 35%, transparent) 60%, transparent)` }}
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                  <span className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                      <CategoryIcon icon={c.icon} className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-display text-xl font-extrabold uppercase leading-tight">{c.name}</span>
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-white/85">
                        {inside.length} {inside.length === 1 ? "place" : "places"}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm text-muted">{c.tagline}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`Places in ${c.name}`}>
                  {inside.slice(0, 4).map((p) => (
                    <li
                      key={p.id}
                      className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
                      style={{ backgroundColor: `color-mix(in oklab, ${hex} 12%, white)`, color: hex }}
                    >
                      {p.name}
                    </li>
                  ))}
                  {inside.length > 4 && <li className="px-1 py-1 text-[11px] font-semibold text-muted">+{inside.length - 4} more</li>}
                </ul>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
