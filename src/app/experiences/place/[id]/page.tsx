import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CalendarDays, Car, Check, ChevronLeft, Clock, Flashlight, Info, MapPin, MessageCircle, SlidersHorizontal } from "lucide-react";
import { getTrip } from "@/data/trips";
import { whatsappLink } from "@/data/site";
import { colorOf, lite } from "@/data/explore";
import { detailsOf, getCatalog, toPlaceCard } from "@/lib/explore";
import { CategoryBadge } from "@/components/CategoryIcon";
import { PlaceCard, PlacePlaceholder } from "@/components/PlaceCard";
import { AddToTrip } from "@/components/planner/AddToTrip";
import { PhotoCreditLine } from "@/components/PhotoCreditLine";
import { GroupSizeNote, largeGroupTrips } from "@/components/GroupSizeNote";
import { placeSeo } from "@/data/seo";
import { JsonLd, placeLd } from "@/components/JsonLd";

// Places added later in /admin/catalog render on first visit, so this route may block.
export const instant = false;

export async function generateStaticParams() {
  const { places } = await getCatalog();
  return places.filter((p) => detailsOf(p)).map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/experiences/place/[id]">): Promise<Metadata> {
  const { id } = await params;
  const place = (await getCatalog()).places.find((p) => p.id === id);
  if (!place) return {};
  const card = toPlaceCard(place);
  return {
    title: placeSeo[id]?.title ?? place.name,
    description: placeSeo[id]?.description ?? place.blurb,
    alternates: { canonical: `/experiences/place/${place.id}` },
    openGraph: card.image ? { images: [card.image] } : undefined,
  };
}

export default async function PlacePage({ params }: PageProps<"/experiences/place/[id]">) {
  const { id } = await params;
  const { categories, places } = await getCatalog();
  const place = places.find((p) => p.id === id);
  const details = place && detailsOf(place);
  const category = place && categories.find((c) => c.id === place.category);
  if (!place || !details || !category) notFound();

  const cat = lite(category);
  const hex = colorOf(category);
  const card = toPlaceCard(place);
  const trip = place.trip ? getTrip(place.trip) : undefined;
  const more = places.filter((p) => p.category === place.category && p.id !== place.id).slice(0, 3).map(toPlaceCard);
  const facts = [
    { icon: MapPin, label: "Region", value: card.regionLabel },
    { icon: Clock, label: "Time needed", value: card.duration },
    { icon: CalendarDays, label: "Best time", value: details.bestTime },
    { icon: Car, label: "From Kandy", value: details.fromKandy },
  ].filter((f) => f.value);

  return (
    <article className="mx-auto max-w-[1400px] px-3 pb-20 pt-24 sm:px-6">
      <JsonLd data={placeLd({ id: place.id, name: place.name, description: details.overview || place.blurb, image: card.image })} />
      <Link href={`/experiences/type/${category.id}`} className="inline-flex items-center gap-1 py-2 text-sm text-muted hover:text-ink">
        <ChevronLeft className="h-4 w-4" /> {category.name}
      </Link>

      <header className="mt-4">
        <Link href={`/experiences/type/${category.id}`} className="transition-opacity hover:opacity-85">
          <CategoryBadge category={cat} />
        </Link>
        <h1 className="display mt-4 max-w-4xl text-4xl text-moss-dark sm:text-6xl">{place.name}</h1>
        <p className="mt-3 max-w-2xl text-muted">{place.blurb}</p>
      </header>

      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[var(--radius-panel)] sm:aspect-[21/9]">
        {card.image ? (
          <Image src={card.image} alt={place.name} fill priority sizes="100vw" className="object-cover" />
        ) : (
          <PlacePlaceholder category={cat} />
        )}
      </div>
      <PhotoCreditLine src={card.image} className="mt-2 text-right" />

      {facts.length > 0 && (
        <ul className="mt-3 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-panel)] bg-line sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ icon: Icon, label, value }) => (
            <li key={label} className="flex items-start gap-3 bg-card p-5">
              <Icon className="mt-0.5 h-5 w-5 shrink-0" style={{ color: hex }} aria-hidden />
              <div>
                <p className="text-xs text-muted">{label}</p>
                <p className="text-sm font-semibold">{value}</p>
              </div>
            </li>
          ))}
        </ul>
      )}


      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_380px]">
        <div className="space-y-14">
          <section>
            <h2 className="display text-2xl">Overview</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">{details.overview}</p>
          </section>

          {details.highlights.length > 0 && (
            <section>
              <h2 className="display text-2xl">Highlights</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {details.highlights.map((h) => (
                  <li key={h} className="flex gap-3 rounded-2xl bg-card p-4 text-sm">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white" style={{ backgroundColor: hex }}>
                      <Check className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {details.parts && details.parts.items.length > 0 && (
            <section>
              <h2 className="display text-2xl">{details.parts.title}</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {details.parts.items.map((part) => (
                  <li key={part.name} className="overflow-hidden rounded-2xl bg-card">
                    <div className="relative aspect-[16/10]" style={part.image ? undefined : { backgroundColor: hex }}>
                      {part.image ? (
                        <Image src={part.image} alt={part.name} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                      ) : (
                        <span className="flex h-full items-center justify-center text-white/80">
                          <Flashlight className="h-10 w-10" aria-hidden />
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-lg font-bold uppercase">{part.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{part.blurb}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {place.gallery && place.gallery.length > 0 && (
            <section>
              <h2 className="display text-2xl">Photos</h2>
              <ul className="mt-5 grid grid-cols-2 gap-3">
                {place.gallery.map((src) => (
                  <li key={src} className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-card">
                    <Image src={src} alt={place.name} fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover" />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {details.tips && details.tips.length > 0 && (
            <section className="rounded-[var(--radius-panel)] bg-sand/50 p-6">
              <h2 className="flex items-center gap-2 font-display font-bold uppercase">
                <Info className="h-5 w-5 text-moss" aria-hidden /> Good to know
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-ink/85">
                {details.tips.map((t) => (
                  <li key={t} className="flex gap-2">
                    <Check className="h-4 w-4 shrink-0 text-moss" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {trip && (
            <section className="flex flex-col gap-4 rounded-[var(--radius-panel)] bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">Part of a set tour</p>
                <p className="mt-1 font-display text-lg font-extrabold uppercase">{trip.title}</p>
                <p className="mt-1 text-sm text-muted">{trip.summary}</p>
              </div>
              <Link
                href={`/experiences/${trip.slug}`}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-moss"
              >
                See the full tour <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </section>
          )}
        </div>

        {/* Sticky quote box */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[var(--radius-panel)] bg-card p-6 shadow-sm">
            <p className="display text-3xl">Price on request</p>
            <p className="mt-1 text-sm text-muted">
              Every trip is custom, so the price depends on your itinerary, group size and duration.
            </p>
            {place.trip && largeGroupTrips.includes(place.trip) && <GroupSizeNote className="mt-4" />}
            <div className="mt-4">
              <AddToTrip place={{ id: place.id, name: place.name, category: place.category }} className="w-full" />
            </div>
            <Link
              href="/contact?plan=1"
              className="mt-2 block rounded-full bg-moss py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-moss-dark"
            >
              Get a custom quote
            </Link>
            <a
              href={whatsappLink(`Hi! I'd like a custom quote for a trip including ${place.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-full border border-ink py-3.5 text-sm font-semibold transition-colors hover:bg-ink hover:text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden /> Ask on WhatsApp
            </a>
            <p className="mt-4 text-center text-xs text-muted">Add places from any topic, then ask for one quote.</p>
            <div className="mt-5 border-t border-line pt-5">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <SlidersHorizontal className="h-4 w-4 text-moss" aria-hidden /> Arranged to your needs
              </p>
              <p className="mt-2 text-xs text-muted">Combine it with other places, change the pace, or make it private.</p>
            </div>
          </div>
        </aside>
      </div>

      {more.length > 0 && (
        <section className="mt-20">
          <h2 className="display text-3xl text-moss-dark">More in {category.name}</h2>
          <div data-reveal-children className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {more.map((p) => (
              <PlaceCard key={p.id} place={p} category={cat} />
            ))}
          </div>
          <Link
            href={`/experiences/type/${category.id}`}
            className="mt-6 inline-flex items-center gap-1 text-sm font-semibold hover:underline"
            style={{ color: hex }}
          >
            See all {category.name} <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </section>
      )}
    </article>
  );
}
