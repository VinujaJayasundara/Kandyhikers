import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MessageCircle, SlidersHorizontal, Users } from "lucide-react";
import type { CategoryLite } from "@/data/explore";
import { whatsappLink } from "@/data/site";
import type { TripCardData } from "@/data/trips";
import { CategoryBadge } from "./CategoryIcon";
import { colorOf } from "@/data/explore";
import { SeasonalBadge } from "./SeasonalBadge";

export function Tag({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
        dark ? "border-white/30 text-white" : "border-line bg-card text-ink"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-white" : "bg-moss"}`} />
      {children}
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "light" | "outline";
}) {
  const styles = {
    primary: "bg-moss text-white hover:bg-moss-dark",
    light: "bg-white text-ink hover:bg-paper",
    outline: "border border-current hover:bg-ink/5",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${styles}`}
    >
      {children} <ArrowUpRight className="h-4 w-4" />
    </Link>
  );
}

/** Image card with title overlaid, as used on Home. */
export function TripPhotoCard({
  trip,
  categories = [],
  className = "",
  sizes,
}: {
  trip: TripCardData;
  categories?: CategoryLite[];
  className?: string;
  sizes: string;
}) {
  return (
    <Link
      href={`/experiences/${trip.slug}`}
      className={`group relative block overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white ${className}`}
    >
      <Image
        src={trip.images[0]}
        alt={trip.title}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/50" />
      <div className="relative flex h-full flex-col justify-between p-6">
        <h3 className="display max-w-md text-2xl sm:text-3xl">{trip.title}</h3>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {categories.map((c) => (
            <CategoryBadge key={c.id} category={c} />
          ))}
          {trip.seasonal && <SeasonalBadge />}
          <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur">{trip.destination}</span>
          <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur">{trip.duration}</span>
          <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur">{trip.difficulty}</span>
        </div>
      </div>
    </Link>
  );
}

/**
 * Standard listing card. `compact` turns it into a short row (photo left, details right) on phones,
 * so long lists need far less scrolling; from `sm` up it is the normal card.
 */
export function TripCard({
  trip,
  categories = [],
  compact = false,
}: {
  trip: TripCardData;
  categories?: CategoryLite[];
  compact?: boolean;
}) {
  const main = categories[0];
  // c(compact, normal): class lists written out in full so Tailwind can see them.
  const c = (compactClasses: string, normalClasses: string) => (compact ? compactClasses : normalClasses);
  return (
    <Link
      href={`/experiences/${trip.slug}`}
      className={`group flex h-full overflow-hidden rounded-[var(--radius-panel)] bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${c("flex-row sm:flex-col", "flex-col")}`}
    >
      <div className={`relative shrink-0 overflow-hidden ${c("w-28 min-h-28 self-stretch sm:aspect-[4/3] sm:w-auto sm:min-h-0 sm:self-auto", "aspect-[4/3] w-auto min-h-0 self-auto")}`}>
        <Image
          src={trip.images[0]}
          alt={trip.title}
          fill
          sizes={compact ? "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 112px" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className={`absolute left-4 top-4 flex-col items-start gap-1.5 ${c("hidden sm:flex", "flex")}`}>
          {categories.slice(0, 2).map((cat) => (
            <CategoryBadge key={cat.id} category={cat} className="shadow-sm" />
          ))}
          {trip.seasonal && <SeasonalBadge className="shadow-sm" />}
        </div>
        <span className={`absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink ${c("hidden sm:inline", "inline")}`}>
          {trip.difficulty}
        </span>
      </div>
      <div className={`flex min-w-0 flex-1 flex-col ${c("p-3.5 sm:p-6", "p-6")}`}>
        {compact && (
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider sm:hidden">
            {main && (
              <>
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: colorOf(main) }} aria-hidden />
                <span style={{ color: colorOf(main) }}>{main.name}</span>
              </>
            )}
            {trip.seasonal && <span className="text-limited">· Seasonal</span>}
            <span className="truncate font-medium text-muted">· {trip.destination}</span>
          </p>
        )}
        <p className={`text-xs font-medium uppercase tracking-widest text-muted ${c("hidden sm:block", "block")}`}>{trip.destination}</p>
        {/* Title and summary always take two lines, so cards in a row line up. */}
        <h3 className={`line-clamp-2 font-display font-extrabold uppercase leading-tight ${c("mt-1 text-[15px] sm:mt-2 sm:min-h-[2lh] sm:text-xl", "mt-2 min-h-[2lh] text-xl")}`}>{trip.title}</h3>
        <p className={`line-clamp-2 min-h-[2lh] text-sm text-muted ${c("hidden sm:mt-2 sm:block", "mt-2 block")}`}>{trip.summary}</p>
        {trip.tags && (
          <ul className={`h-6 flex-wrap gap-1.5 overflow-hidden ${c("hidden sm:mt-3 sm:flex", "mt-3 flex")}`} aria-label="Tags">
            {trip.tags.slice(0, 3).map((t) => (
              <li key={t} className="rounded-full bg-moss/10 px-2.5 py-0.5 text-[11px] font-semibold text-moss-dark">
                {t}
              </li>
            ))}
          </ul>
        )}
        {/* Facts, price and button sit together at the bottom of every card. */}
        <div className={`mt-auto flex flex-wrap items-center text-xs text-muted ${c("pt-1.5 gap-x-3 gap-y-1 sm:pt-4 sm:gap-4", "pt-4 gap-4")}`}>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {trip.duration}
          </span>
          <span className={`items-center gap-1 ${c("hidden sm:inline-flex", "inline-flex")}`}>
            <Users className="h-3.5 w-3.5" /> {trip.groupSize}
          </span>
        </div>
        <div className={`flex items-end justify-between ${c("pt-2 sm:pt-5", "pt-5")}`}>
          <div>
            <p className={`font-semibold ${c("text-sm sm:text-base", "text-base")}`}>Price on request</p>
          </div>
          <span
            className={`items-center gap-1 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-moss ${c("hidden sm:inline-flex", "inline-flex")}`}
          >
            View trip <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
          {compact && <ArrowUpRight className="h-4 w-4 shrink-0 text-muted sm:hidden" aria-hidden />}
        </div>
      </div>
    </Link>
  );
}

/** "Plan your own trip" card that sits in the trip grid and matches the trip cards. */
export function TailorMadeCard({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`flex flex-col justify-between gap-4 rounded-[var(--radius-panel)] bg-moss-dark text-white ${compact ? "p-5 sm:p-6" : "p-6"}`}
    >
      <div>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sun text-ink">
          <SlidersHorizontal className="h-5 w-5" aria-hidden />
        </span>
        <p className="mt-4 text-xs font-medium uppercase tracking-widest text-white/70">Tailor-made</p>
        <h3 className="mt-2 font-display text-xl font-extrabold uppercase leading-tight">Tailor-made itineraries</h3>
        <p className="mt-2 text-sm text-white/85">
          Choose your interests and activities, set your pace, and we&apos;ll plan the rest. Prices depend on your itinerary, group size and duration.
        </p>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
        <a
          href={whatsappLink("Hi! I'd like a custom quote for a tailor-made Sri Lanka trip.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-sun px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-white"
        >
          <MessageCircle className="h-4 w-4" aria-hidden /> Plan on WhatsApp
        </a>
        <Link
          href="/contact"
          className="flex-1 rounded-full border border-white/60 px-4 py-2.5 text-center text-xs font-semibold transition-colors hover:bg-white hover:text-ink"
        >
          Get a custom quote
        </Link>
      </div>
    </div>
  );
}

/** Dark rounded hero panel shared by inner pages. */
export function PageHero({
  image,
  eyebrow,
  title,
  children,
  alt = "",
  heightClass = "min-h-[420px] sm:min-h-[460px]",
  imageClass = "",
  titleClass = "max-w-4xl",
  overlayClass = "from-black/70 via-black/20 to-black/40",
}: {
  image: string;
  alt?: string; // set when the photo shows people or a place worth describing
  heightClass?: string; // taller covers for photos with faces
  overlayClass?: string; // lighter shading for colourful photos; keep the white text readable
  titleClass?: string; // narrower headings keep clear of people in the photo
  imageClass?: string; // e.g. object-[50%_40%] to choose which part shows
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="px-3 pt-3">
      <div className={`relative mx-auto flex max-w-[1400px] items-end overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white ${heightClass}`}>
        <Image src={image} alt={alt} fill fetchPriority="high" loading="eager" quality={60} sizes="100vw" className={`object-cover ${imageClass}`} />
        <div className={`absolute inset-0 bg-gradient-to-t ${overlayClass}`} />
        <div className="relative w-full px-6 pb-10 pt-28 sm:px-12 sm:pt-32">
          {eyebrow && <Tag dark>{eyebrow}</Tag>}
          <h1 className={`display mt-4 text-[2.5rem] sm:text-6xl lg:text-7xl ${titleClass}`}>{title}</h1>
          {children}
        </div>
      </div>
    </section>
  );
}

/** Tailor-made itineraries: every trip is custom, so prices are on request. */
export function TailorMadeBanner({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex flex-col gap-5 rounded-[var(--radius-panel)] bg-moss-dark p-6 text-white sm:p-8 md:flex-row md:items-center md:justify-between ${className}`}
    >
      <div className="flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sun text-ink">
          <SlidersHorizontal className="h-5 w-5" aria-hidden />
        </span>
        <div>
          <p className="font-display text-lg font-extrabold uppercase">Tailor-made itineraries</p>
          <p className="mt-1 max-w-2xl text-sm text-white/85">
            Choose your interests and activities, set your pace, and we&apos;ll plan the rest. Prices depend on your itinerary, group size and duration.
          </p>
        </div>
      </div>
      <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
        <Link
          href="/contact?plan=1"
          className="rounded-full bg-sun px-5 py-3 text-center text-sm font-semibold text-ink transition-colors hover:bg-white"
        >
          Get a custom quote
        </Link>
        <a
          href={whatsappLink("Hi! I'd like a custom quote for a tailor-made Sri Lanka trip.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-full border border-white/60 px-5 py-3 text-sm font-semibold transition-colors hover:bg-white hover:text-ink"
        >
          <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
        </a>
      </div>
    </div>
  );
}


