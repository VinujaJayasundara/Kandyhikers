import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MessageCircle, Mountain, Plane, SlidersHorizontal } from "lucide-react";
import { formatPrice } from "@/data/catalog";
import { site, whatsappLink } from "@/data/site";
import type { TripCardData } from "@/data/trips";
import { KindBadge } from "./KindBadge";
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
export function TripPhotoCard({ trip, className = "", sizes }: { trip: TripCardData; className?: string; sizes: string }) {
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
          <KindBadge kind={trip.kind} />
          {trip.seasonal && <SeasonalBadge />}
          <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur">{trip.destination}</span>
          <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur">{trip.duration}</span>
          <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur">{trip.difficulty}</span>
        </div>
      </div>
    </Link>
  );
}

/** Standard listing card. */
export function TripCard({ trip }: { trip: TripCardData }) {
  return (
    <Link
      href={`/experiences/${trip.slug}`}
      className="group flex flex-col overflow-hidden rounded-[var(--radius-panel)] bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={trip.images[0]}
          alt={trip.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 flex flex-col items-start gap-1.5">
          <KindBadge kind={trip.kind} className="shadow-sm" />
          {trip.seasonal && <SeasonalBadge className="shadow-sm" />}
        </div>
        <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">
          {trip.difficulty}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium uppercase tracking-widest text-muted">{trip.destination}</p>
        <h3 className="mt-2 font-display text-xl font-extrabold uppercase leading-tight">{trip.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{trip.summary}</p>
        {trip.tags && (
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tags">
            {trip.tags.map((t) => (
              <li key={t} className="rounded-full bg-moss/10 px-2.5 py-0.5 text-[11px] font-semibold text-moss-dark">
                {t}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 flex items-center gap-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {trip.duration}
          </span>
          <span className="inline-flex items-center gap-1">
            <Mountain className="h-3.5 w-3.5" /> {trip.groupSize}
          </span>
        </div>
        <div className="mt-auto flex items-end justify-between pt-6">
          <div>
            {trip.priceFrom !== null && <p className="text-xs text-muted">From</p>}
            <p className="font-semibold">{formatPrice(trip)}</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-moss">
            View trip <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

/** Dark rounded hero panel shared by inner pages. */
export function PageHero({
  image,
  eyebrow,
  title,
  children,
}: {
  image: string;
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="px-3 pt-3">
      <div className="relative mx-auto flex min-h-[420px] max-w-[1400px] items-end sm:min-h-[460px] overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white">
        <Image src={image} alt="" fill fetchPriority="high" loading="eager" quality={60} sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/40" />
        <div className="relative w-full px-6 pb-10 pt-28 sm:px-12 sm:pt-32">
          {eyebrow && <Tag dark>{eyebrow}</Tag>}
          <h1 className="display mt-4 max-w-4xl text-[2.5rem] sm:text-6xl lg:text-7xl">{title}</h1>
          {children}
        </div>
      </div>
    </section>
  );
}

/** "Airport pickup" highlight: start from the airport, Kandy or anywhere in Sri Lanka. */
/** Tells visitors every hike and tour can be changed to suit them. */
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
          <p className="font-display text-lg font-extrabold uppercase">Every hike &amp; tour, arranged your way</p>
          <p className="mt-1 max-w-2xl text-sm text-white/85">
            Pick your dates, pace and length, combine trips, or go private. Tell us what you need and we&apos;ll plan the
            route around you.
          </p>
        </div>
      </div>
      <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
        <a
          href={whatsappLink("Hi! I'd like to plan a hike or tour that's arranged around what we need.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-full bg-sun px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white"
        >
          <MessageCircle className="h-4 w-4" aria-hidden /> Plan my trip
        </a>
        <Link
          href="/contact"
          className="rounded-full border border-white/60 px-5 py-3 text-center text-sm font-semibold transition-colors hover:bg-white hover:text-ink"
        >
          Send an enquiry
        </Link>
      </div>
    </div>
  );
}

export function PickupBanner({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-start gap-4 rounded-[var(--radius-panel)] bg-sand/60 p-5 sm:items-center sm:p-6 ${className}`}>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white">
        <Plane className="h-5 w-5" aria-hidden />
      </span>
      <div>
        <p className="font-display text-base font-extrabold uppercase">{site.pickup.title} &amp; flexible start</p>
        <p className="mt-1 text-sm text-ink/80">{site.pickup.line}</p>
      </div>
    </div>
  );
}
