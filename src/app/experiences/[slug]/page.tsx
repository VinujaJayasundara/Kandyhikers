import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Clock, MapPin, Mountain, Users, X, MessageCircle, ChevronLeft, HeartHandshake, SlidersHorizontal } from "lucide-react";
import { getTrip, toCard, trips } from "@/data/trips";
import { whatsappLink } from "@/data/site";
import { Gallery } from "@/components/Gallery";
import { TripCard } from "@/components/ui";
import { CategoryBadge } from "@/components/CategoryIcon";
import { AddToTrip } from "@/components/planner/AddToTrip";
import { getCatalog, tripCategoryMap } from "@/lib/explore";
import { TripReviews } from "@/components/testimonials/TripReviews";
import { SeasonalBadge } from "@/components/SeasonalBadge";
import { SeasonBox } from "@/components/SeasonBox";
import { TripStops } from "@/components/TripStops";
import { GroupSizeNote, largeGroupTrips } from "@/components/GroupSizeNote";
import { Carousel } from "@/components/Carousel";
import { getSeason } from "@/lib/seasons";
import { sortedPosts } from "@/data/journal";
import { PostCard } from "@/components/PostCard";
import { tripSeo } from "@/data/seo";
import { JsonLd, tripLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return trips.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/experiences/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const trip = getTrip(slug);
  if (!trip) return {};
  return {
    title: tripSeo[slug]?.title ?? trip.title,
    description: tripSeo[slug]?.description ?? trip.summary,
    alternates: { canonical: `/experiences/${trip.slug}` },
    openGraph: { images: [trip.images[0]] },
  };
}

export default async function TripPage({ params }: PageProps<"/experiences/[slug]">) {
  const { slug } = await params;
  const trip = getTrip(slug);
  if (!trip) notFound();

  const guides = sortedPosts.filter((p) => p.relatedTrips.includes(trip.slug)).slice(0, 3);
  const season = trip.seasonal ? await getSeason(trip.slug) : null;
  const catalog = await getCatalog();
  const tripCats = tripCategoryMap(catalog);
  const cats = tripCats[trip.slug] ?? [];
  const place = catalog.places.find((p) => p.trip === trip.slug);
  // Related: other trips sharing a category, falling back to the same internal type.
  const catIds = new Set(cats.map((c) => c.id));
  const related = trips
    .filter((t) => t.slug !== trip.slug)
    .map((t) => ({ t, score: (tripCats[t.slug] ?? []).filter((c) => catIds.has(c.id)).length * 2 + Number(t.category === trip.category) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((x) => toCard(x.t));
  const facts = [
    { icon: Clock, label: "Duration", value: trip.duration },
    { icon: Mountain, label: "Difficulty", value: trip.difficulty },
    { icon: Users, label: "Group size", value: trip.groupSize },
    { icon: MapPin, label: "Destination", value: trip.destination },
  ];

  return (
    <article className="mx-auto max-w-[1400px] px-3 pb-20 pt-24 sm:px-6">
      <JsonLd data={tripLd(trip)} />
      <Link href="/experiences" className="inline-flex items-center gap-1 py-2 text-sm text-muted hover:text-ink">
        <ChevronLeft className="h-4 w-4" /> All experiences
      </Link>

      <header className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {cats.map((c) => (
              <Link key={c.id} href={`/experiences/type/${c.id}`} className="transition-opacity hover:opacity-85">
                <CategoryBadge category={c} />
              </Link>
            ))}
            {trip.seasonal && <SeasonalBadge />}
          </div>
          <h1 className="display mt-4 max-w-4xl text-4xl text-moss-dark sm:text-6xl">{trip.title}</h1>
          {trip.hidden && (
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tags">
              {trip.hidden.tags.map((t) => (
                <li key={t} className="rounded-full bg-moss/10 px-3 py-1 text-xs font-semibold text-moss-dark">
                  {t}
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>

      <div className="mt-8">
        <Gallery images={trip.images} title={trip.title} coverFocus={trip.coverFocus} />
      </div>

      <ul className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-panel)] bg-line md:grid-cols-4">
        {facts.map(({ icon: Icon, label, value }) => (
          <li key={label} className="flex items-center gap-3 bg-card p-5">
            <Icon className="h-5 w-5 shrink-0 text-moss" aria-hidden />
            <div>
              <p className="text-xs text-muted">{label}</p>
              <p className="text-sm font-semibold">{value}</p>
            </div>
          </li>
        ))}
      </ul>


      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_380px]">
        <div className="space-y-14">
          <section>
            <h2 className="display text-2xl">Overview</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">{trip.overview}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {trip.highlights.map((h) => (
                <li key={h} className="rounded-full bg-card px-4 py-2 text-sm">{h}</li>
              ))}
            </ul>
          </section>

          {trip.hidden && (
            <section className="rounded-[var(--radius-panel)] bg-sand/50 p-6">
              <h2 className="flex items-center gap-2 font-display font-bold uppercase">
                <HeartHandshake className="h-5 w-5 text-moss" aria-hidden /> How these visits work
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-ink/85">
                <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-moss" />Visits are arranged with the community and led by its members. It is their home, not a show.</li>
                <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-moss" />Small groups only, so visits stay unhurried and personal.</li>
                <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-moss" />Part of every booking goes directly to the community.</li>
                <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-moss" />Please ask before taking photos, and dress modestly.</li>
              </ul>
            </section>
          )}

          {trip.stops && <TripStops stops={trip.stops} trip={{ slug: trip.slug, title: trip.title }} />}

          <section>
            <h2 className="display text-2xl">Itinerary</h2>
            <ol className="mt-6 space-y-0">
              {trip.itinerary.map((step, i) => (
                <li key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
                  {i < trip.itinerary.length - 1 && <span className="absolute left-[15px] top-8 h-full w-px bg-line" aria-hidden />}
                  <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-moss text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display font-bold uppercase">{step.title}</h3>
                    <p className="mt-1 text-sm text-muted">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section data-reveal-children className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-[var(--radius-panel)] bg-card p-6">
              <h2 className="font-display font-bold uppercase">Included</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {trip.included.map((x) => (
                  <li key={x} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-moss" />{x}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[var(--radius-panel)] bg-card p-6">
              <h2 className="font-display font-bold uppercase">Not included</h2>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {trip.excluded.map((x) => (
                  <li key={x} className="flex gap-2"><X className="h-4 w-4 shrink-0" />{x}</li>
                ))}
              </ul>
            </div>
          </section>

          <section>
            <h2 className="display text-2xl">What to bring</h2>
            <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
              {trip.bring.map((x) => (
                <li key={x} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-moss" />{x}</li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sticky enquiry box */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[var(--radius-panel)] bg-card p-6 shadow-sm">
            {trip.seasonal ? (
              <SeasonBox trip={{ slug: trip.slug, title: trip.title }} seasonal={trip.seasonal} season={season} />
            ) : (
              <>
              <p className="display text-3xl">Price on request</p>
              <p className="mt-1 text-sm text-muted">
                Every trip is custom, so the price depends on your itinerary, group size and duration.
              </p>
              <Link
                href={`/contact?trip=${trip.slug}`}
                className="mt-6 block rounded-full bg-moss py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-moss-dark"
              >
                Get a custom quote
              </Link>
              <a
                href={whatsappLink(`Hi! I'd like a custom quote for the ${trip.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 rounded-full border border-ink py-3.5 text-sm font-semibold transition-colors hover:bg-ink hover:text-white"
              >
                <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
              </a>
              </>
            )}
            {largeGroupTrips.includes(trip.slug) && <GroupSizeNote className="mt-4" />}
            {place && (
              <div className="mt-2 flex justify-center">
                <AddToTrip place={{ id: place.id, name: place.name, category: place.category }} className="w-full" />
              </div>
            )}
            <p className="mt-4 text-center text-xs text-muted">No payment needed to enquire.</p>
            <div className="mt-5 border-t border-line pt-5">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <SlidersHorizontal className="h-4 w-4 text-moss" aria-hidden /> Arranged to your needs
              </p>
              <p className="mt-2 text-xs text-muted">
                Change the dates, pace, length or route, add another trip, or make it private. Just tell us when you enquire.
              </p>
            </div>
          </div>
        </aside>
      </div>

      <TripReviews trip={trip.slug} title={trip.title} />

      {guides.length > 0 && (
        <section className="mt-20">
          <h2 className="display text-3xl text-moss-dark">Read before you go</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="display text-3xl text-moss-dark">You might also like</h2>
          <div className="mt-6">
            <Carousel label="You might also like">
              {related.map((t) => (
                <TripCard key={t.slug} trip={t} categories={tripCats[t.slug]} />
              ))}
            </Carousel>
          </div>
        </section>
      )}
    </article>
  );
}
