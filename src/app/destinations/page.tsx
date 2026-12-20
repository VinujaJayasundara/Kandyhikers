import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Car } from "lucide-react";
import { IMG, tripsFor } from "@/data/trips";
import { CategoryIcon } from "@/components/CategoryIcon";
import { colorOf, lite } from "@/data/explore";
import { getCatalog, toPlaceCard } from "@/lib/explore";
import { places, regions, seasons, type Region } from "@/data/destinations";
import { ButtonLink, PageHero, Tag } from "@/components/ui";
import { DestinationMap, type Thing } from "./DestinationMap";
import { StickyMap } from "./StickyMap";

export const metadata: Metadata = {
  alternates: { canonical: "/destinations" },
  title: "Destinations",
  description:
    "Where we guide in Sri Lanka: Kandy and the hill country, the Knuckles, Ella, the Cultural Triangle, the south and east coasts, and wild places most travellers never see.",
};

const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// One hue, light → dark. The light step also gets an outline so its cells stay visible on the card.
const seasonStyle = ["bg-season-off ring-1 ring-inset ring-field/40", "bg-season-good", "bg-season-best"];
const seasonLabel = ["Wetter / off-season", "Good", "Best"];

export default async function DestinationsPage() {
  const catalog = await getCatalog();
  const catOrder = new Map(catalog.categories.map((c, i) => [c.id, i]));
  const catById = new Map(catalog.categories.map((c) => [c.id, lite(c)]));

  /**
   * What to do at each destination: the catalog places it lists, plus the tours whose destination
   * matches it. Sorted by topic so the colours sit together.
   */
  const things: Record<string, Thing[]> = Object.fromEntries(
    places.map((d) => {
      const tripSlugs = new Set(tripsFor(d).map((t) => t.slug));
      const list = catalog.places
        .filter((p) => d.see.includes(p.id) || (p.trip && p.id === p.trip && tripSlugs.has(p.trip)))
        .map(toPlaceCard)
        .filter((p, i, all) => p.href && all.findIndex((x) => x.href === p.href) === i)
        .sort((a, b) => (catOrder.get(a.category) ?? 99) - (catOrder.get(b.category) ?? 99))
        .map((p) => ({ id: p.id, name: p.name, href: p.href!, duration: p.duration, cat: catById.get(p.category) }));
      return [d.slug, list];
    }),
  );
  const regionKeys = Object.keys(regions) as Region[];
  const countIn = (r: Region) => places.filter((p) => p.region === r).reduce((n, p) => n + things[p.slug].length, 0);

  return (
    <>
      <PageHero image={IMG.hanthanaRidge} eyebrow="Destinations" title="Where we'll take you">
        <p className="mt-4 max-w-xl text-white/85">
          Our base is Kandy, in the middle of the island: minutes from forest trails, an hour to the cloud forest and
          a morning&apos;s drive to the coast.
        </p>
      </PageHero>

      {/* Jump to a region */}
      <nav aria-label="Regions" className="mx-auto max-w-[1400px] px-3 pt-3 sm:px-6">
        <ul className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {regionKeys.map((r) => (
            <li key={r} className="shrink-0">
              <a
                href={`#${r}`}
                className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-semibold shadow-sm transition-colors hover:bg-white"
              >
                {regions[r].label}
                <span className="rounded-full bg-sand/70 px-2 py-0.5 text-xs text-muted">{countIn(r)}</span>
              </a>
            </li>
          ))}
          <li className="shrink-0">
            <a href="#when-to-go" className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-moss-dark hover:bg-card">
              <CalendarDays className="h-4 w-4" aria-hidden /> When to go
            </a>
          </li>
        </ul>
      </nav>

      {/* Interactive map */}
      <section className="mx-auto max-w-[1400px] px-3 py-3">
        <DestinationMap things={things} />
      </section>

      {/* By region, with the map pinned alongside on bigger screens */}
      <div className="mx-auto max-w-[1400px] px-3 pt-16 sm:px-6 sm:pt-20 lg:grid lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-8">
        <aside className="hidden lg:block">
          {/* Width follows the screen height so the whole island (about 1 : 1.6) always fits. */}
          <div className="sticky top-24 w-[min(34vw,calc((100dvh-11rem)*0.62))]">
            <StickyMap />
          </div>
        </aside>
        <div>
          {regionKeys.map((r) => {
            const inRegion = places.filter((p) => p.region === r);
            return (
              <section key={r} id={r} className="scroll-mt-24 pt-16 first:pt-0 sm:pt-20 sm:first:pt-0">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <Tag>
                      {inRegion.length} {inRegion.length === 1 ? "destination" : "destinations"} · {countIn(r)} things to do
                    </Tag>
                    <h2 className="display mt-4 text-4xl text-moss-dark sm:text-5xl">{regions[r].label}</h2>
                  </div>
                  <p className="max-w-xs text-sm text-muted">{regions[r].blurb}</p>
                </div>
                <div data-reveal-children className="mt-8 grid gap-4 sm:grid-cols-2">
                  {inRegion.map((p) => {
                    const list = things[p.slug];
                    return (
                      <article key={p.slug} id={p.slug} className="flex scroll-mt-24 flex-col overflow-hidden rounded-[var(--radius-panel)] bg-card">
                        <div className="relative aspect-[16/10]">
                          <Image src={p.image} alt={p.name} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                          {p.base && (
                            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">Our base</span>
                          )}
                          <h3 className="absolute bottom-4 left-5 right-5 font-display text-2xl font-extrabold uppercase leading-tight text-white">
                            {p.name}
                          </h3>
                        </div>
                        <div className="flex flex-1 flex-col p-5 sm:p-6">
                          <p className="text-sm text-muted">{p.blurb}</p>
                          <p className="mt-4 flex flex-wrap gap-2 text-xs">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1.5">
                              <Car className="h-3.5 w-3.5 text-muted" aria-hidden /> {p.fromKandy}
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1.5">
                              <CalendarDays className="h-3.5 w-3.5 text-muted" aria-hidden /> Best {p.bestTime}
                            </span>
                          </p>
                          {list.length > 0 && (
                            <>
                              <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-muted">
                                {list.length} {list.length === 1 ? "thing" : "things"} to do
                              </p>
                              <ul className="mt-2.5 flex flex-wrap gap-2">
                                {list.map((t) => {
                                  const hex = colorOf(t.cat);
                                  return (
                                    <li key={t.id}>
                                      <Link
                                        href={t.href}
                                        title={t.cat?.name}
                                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-80"
                                        style={{ backgroundColor: `color-mix(in oklab, ${hex} 12%, white)`, color: hex }}
                                      >
                                        {t.cat && <CategoryIcon icon={t.cat.icon} className="h-3.5 w-3.5 shrink-0" />}
                                        {t.name}
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            </>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}

        </div>
      </div>

      {/* Browse by topic */}
      <section className="mx-auto max-w-[1400px] px-3 pt-16 sm:px-6 sm:pt-20">
        <div className="rounded-[var(--radius-panel)] bg-card p-6 sm:p-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Tag>Or by interest</Tag>
              <h2 className="display mt-4 text-3xl text-moss-dark sm:text-4xl">Browse by topic</h2>
            </div>
            <p className="max-w-sm text-sm text-muted">Every hike, beach, waterfall and show across the island, grouped by what you enjoy.</p>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {catalog.categories.map((c) => {
              const hex = colorOf(c);
              const n = catalog.places.filter((p) => p.category === c.id).length;
              return (
                <li key={c.id}>
                  <Link
                    href={`/experiences/type/${c.id}`}
                    className="group flex h-full items-center gap-3 rounded-2xl px-3 py-3 transition-colors hover:bg-paper"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white" style={{ backgroundColor: hex }}>
                      <CategoryIcon icon={c.icon} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold leading-tight">{c.name}</span>
                      <span className="text-xs text-muted">{n} {n === 1 ? "place" : "places"}</span>
                    </span>
                    <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-muted opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* When to go (mint band) */}
      <div className="band band-mint contours ridges mt-14 mb-3 sm:mt-20">
      <section className="mx-auto max-w-[1400px] px-3 pt-14 sm:px-6 sm:pt-20">
        <div data-reveal id="when-to-go" className="scroll-mt-24 rounded-[var(--radius-panel)] bg-card p-6 sm:p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Tag>When to go</Tag>
              <h2 className="display mt-4 text-3xl text-moss-dark sm:text-4xl">Two monsoons, one island</h2>
              <p className="mt-3 max-w-xl text-sm text-muted">
                When it rains in the south-west, the east coast is usually dry, and the other way round. There&apos;s
                always somewhere good to go.
              </p>
            </div>
            <ul className="flex flex-wrap gap-4 text-xs text-muted">
              {seasonLabel.map((l, i) => (
                <li key={l} className="flex items-center gap-2">
                  <span className={`h-3 w-3 rounded-sm ${seasonStyle[i]}`} /> {l}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mt-8 overflow-x-auto">
            <table className="w-full min-w-[560px] border-separate border-spacing-1 text-sm">
              <thead>
                <tr>
                  <th className="w-44 text-left font-normal text-muted"><span className="sr-only">Area</span></th>
                  {months.map((m, i) => (
                    <th key={i} scope="col" className="text-center text-xs font-semibold text-muted">
                      <abbr title={monthNames[i]} className="no-underline">{m}</abbr>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {seasons.map((s) => (
                  <tr key={s.area}>
                    <th scope="row" className="pr-3 text-left text-sm font-semibold">{s.area}</th>
                    {s.months.map((v, i) => (
                      <td key={i} className={`h-9 rounded-md ${seasonStyle[v]}`} title={`${monthNames[i]}: ${seasonLabel[v]}`}>
                        <span className="sr-only">{seasonLabel[v]}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-muted">General guide only. Weather varies year to year, so ask us before you book.</p>
        </div>

        <div data-reveal className="mt-3 flex flex-col items-start justify-between gap-6 rounded-[var(--radius-panel)] bg-moss p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="display text-3xl">Not sure where to go?</h2>
            <p className="mt-2 max-w-lg text-sm text-white/90">
              Tell us your dates and what you enjoy, and we&apos;ll suggest a route that fits the season.
            </p>
          </div>
          <ButtonLink href="/contact" variant="light">Ask a local guide</ButtonLink>
        </div>
      </section>
      </div>
    </>
  );
}
