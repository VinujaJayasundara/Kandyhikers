import type { Metadata } from "next";
import { Suspense } from "react";
import { IMG } from "@/data/trips";
import { regions } from "@/data/destinations";
import { site } from "@/data/site";
import { getCatalog, sampleTripCards, toPlaceCard } from "@/lib/explore";
import { SampleTrips } from "@/components/planner/SampleTrips";
import { TopicCards } from "@/components/CategoryTiles";
import { lite } from "@/data/explore";
import { PageHero, Tag } from "@/components/ui";
import { PlaceCard } from "@/components/PlaceCard";
import { ExperiencesBrowser } from "./ExperiencesBrowser";
import { RecentReviews } from "@/components/testimonials/RecentReviews";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Cultural, eco, community, adventure, safari, beach and hidden experiences across Sri Lanka. Mix any places into one custom trip.",
};

export default async function ExperiencesPage() {
  const catalog = await getCatalog();
  const { categories, places } = catalog;
  const cats = categories.map(lite);
  const known = new Set(cats.map((c) => c.id));
  const cards = places.filter((p) => known.has(p.category)).map(toPlaceCard);
  // Only regions that have at least one place.
  const regionOptions = (Object.keys(regions) as (keyof typeof regions)[])
    .filter((r) => cards.some((c) => c.region === r))
    .map((r) => ({ value: r, label: regions[r].label }));
  const catById = new Map(cats.map((c) => [c.id, c]));
  // Topic photo: its own, else the first place in it that has one.
  const topicImages = Object.fromEntries(categories.map((c) => [c.id, c.image ?? cards.find((p) => p.category === c.id && p.image)?.image]));

  return (
    <>
      <PageHero image={IMG.hikerValley} eyebrow="Experiences" title="Build your Sri Lanka journey">
        <p className="mt-4 max-w-xl text-white/85">
          Choose a topic, tick the places you&apos;d like inside it, and mix as many topics as you want into one trip.
          We plan the route and send you a custom quote.
        </p>
        <p className="mt-2 max-w-xl text-sm font-semibold text-white">{site.pickup.line}</p>
        <p className="mt-1 max-w-xl text-sm text-white/85">Free, no-obligation quote. We usually reply within a few hours.</p>
      </PageHero>
      <section id="sample-trips" className="mx-auto max-w-[1400px] scroll-mt-24 px-3 pt-10 sm:px-6 sm:pt-14">
        <Tag>Not sure where to start?</Tag>
        <h2 className="display mt-4 text-4xl text-moss-dark sm:text-5xl">Start from a sample trip</h2>
        <p className="mt-3 max-w-xl text-sm text-muted">
          Use one as it is, or add it to your trip and change anything: swap places, add days, slow it down.
        </p>
        <div data-reveal-children className="mt-8">
          <SampleTrips trips={sampleTripCards(catalog)} categories={cats} />
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-3 pt-14 sm:px-6 sm:pt-20">
        <Tag>{cats.length} topics</Tag>
        <h2 className="display mt-4 text-4xl text-moss-dark sm:text-5xl">Or choose by topic</h2>
        <p className="mt-3 max-w-xl text-sm text-muted">
          Each topic has its own places to pick from, just like choosing the parks on a safari.
        </p>
        <div data-reveal-children className="mt-8">
          <TopicCards catalog={catalog} images={topicImages} />
        </div>
      </section>

      <section id="all-places" className="mx-auto max-w-[1400px] scroll-mt-24 px-3 py-14 sm:px-6 sm:py-20">
        <h2 className="display text-3xl text-moss-dark sm:text-4xl">Or search every place</h2>
        <p className="mt-3 mb-6 max-w-xl text-sm text-muted">Filter by topic, region and length, and add places from anywhere.</p>
        {/* Filters read ?cat= from the URL, so they render on the client. */}
        <Suspense
          fallback={
            <div className="grid gap-3 pt-40 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {cards.slice(0, 9).map((p) => (
                <PlaceCard key={p.id} place={p} category={catById.get(p.category)!} />
              ))}
            </div>
          }
        >
          <ExperiencesBrowser places={cards} categories={cats} regions={regionOptions} />
        </Suspense>
      </section>
      <div className="band band-sand contours mb-3 pt-14 sm:pt-20">
        <RecentReviews />
      </div>
    </>
  );
}
