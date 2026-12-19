import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { colorOf, type CategoryLite, type PlaceCardData } from "@/data/explore";
import { CategoryBadge, CategoryIcon } from "./CategoryIcon";
import { SeasonalBadge } from "./SeasonalBadge";
import { AddToTrip } from "./planner/AddToTrip";

/** Coloured stand-in for places without a photo yet: category colour, map lines and the category icon. */
export function PlacePlaceholder({ category, className = "" }: { category: CategoryLite; className?: string }) {
  const hex = colorOf(category);
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center ${className}`}
      style={{ background: `linear-gradient(135deg, ${hex}, color-mix(in oklab, ${hex} 70%, black))` }}
      aria-hidden
    >
      <div className="absolute inset-0 bg-[url('/patterns/contours.svg')] bg-[length:420px] bg-center opacity-20 [filter:brightness(0)_invert(1)]" />
      <CategoryIcon icon={category.icon} className="relative h-10 w-10 text-white/85" />
    </div>
  );
}

/**
 * A place in a category (Sigiriya, Yala, Ambalangoda masks…). Phones: a short row (photo left);
 * from `sm` up: a regular card. Opens its detail or trip page; "Add to my trip" works on every card.
 */
export function PlaceCard({ place, category }: { place: PlaceCardData; category: CategoryLite }) {
  const href = place.href;
  const region = place.regionLabel;
  const meta = [region, place.duration].filter(Boolean);

  return (
    <article className="group relative flex overflow-hidden rounded-[var(--radius-panel)] bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:flex-col">
      <div className="relative w-28 shrink-0 self-stretch overflow-hidden sm:aspect-[4/3] sm:w-auto sm:self-auto">
        {place.image ? (
          <Image
            src={place.image}
            alt={place.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 112px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <PlacePlaceholder category={category} />
        )}
        <div className="absolute left-4 top-4 hidden flex-col items-start gap-1.5 sm:flex">
          <CategoryBadge category={category} className="shadow-sm" />
          {place.seasonal && <SeasonalBadge className="shadow-sm" />}
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-3.5 sm:p-6">
        <div className="flex flex-wrap items-center gap-1 sm:hidden">
          <CategoryBadge category={category} variant="soft" className="!px-2 !py-0.5 !text-[10px]" />
          {place.seasonal && <span className="text-[10px] font-bold uppercase tracking-wider text-limited">Seasonal</span>}
        </div>
        <h3 className="mt-1.5 font-display text-[15px] font-extrabold uppercase leading-tight sm:mt-0 sm:text-xl">
          {href ? (
            <Link href={href} className="after:absolute after:inset-0 after:content-['']">
              {place.name}
            </Link>
          ) : (
            place.name
          )}
        </h3>
        <p className="mt-2 hidden line-clamp-3 text-sm text-muted sm:block">{place.blurb}</p>
        {place.tags && (
          <ul className="mt-3 hidden flex-wrap gap-1.5 sm:flex" aria-label="Tags">
            {place.tags.map((t) => (
              <li key={t} className="rounded-full bg-moss/10 px-2.5 py-0.5 text-[11px] font-semibold text-moss-dark">
                {t}
              </li>
            ))}
          </ul>
        )}
        {meta.length > 0 && (
          <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted sm:mt-4">
            {region && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" aria-hidden /> {region}
              </span>
            )}
            {place.duration && (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden /> {place.duration}
              </span>
            )}
          </p>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2.5 sm:pt-6">
          <p className="text-xs font-semibold text-muted">Price on request</p>
          <div className="flex items-center gap-2">
            {href && (
              <span className="hidden items-center gap-1 text-xs font-semibold text-moss sm:inline-flex" aria-hidden>
                Details <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            )}
            <AddToTrip place={{ id: place.id, name: place.name, category: place.category }} size="sm" />
          </div>
        </div>
      </div>
    </article>
  );
}
