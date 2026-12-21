import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronLeft } from "lucide-react";
import { getCatalog, toPlaceCard } from "@/lib/explore";
import { colorOf, lite, type PlaceCardData } from "@/data/explore";
import { topicSeo } from "@/data/seo";
import { CategoryIcon } from "@/components/CategoryIcon";
import { TailorMadeBanner } from "@/components/ui";
import { TopicPlaces } from "@/components/planner/TopicPlaces";

// Categories added later in /admin/catalog render on first visit, so this route may block.
export const instant = false;

export async function generateStaticParams() {
  return (await getCatalog()).categories.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/experiences/type/[id]">): Promise<Metadata> {
  const { id } = await params;
  const c = (await getCatalog()).categories.find((x) => x.id === id);
  if (!c) return {};
  return {
    title: topicSeo[id]?.title ?? c.name,
    description: topicSeo[id]?.description ?? c.tagline,
    alternates: { canonical: `/experiences/type/${c.id}` },
  };
}

export default async function CategoryPage({ params }: PageProps<"/experiences/type/[id]">) {
  const { id } = await params;
  const { categories, places } = await getCatalog();
  const category = categories.find((c) => c.id === id);
  if (!category) notFound();

  const cat = lite(category);
  const hex = colorOf(category);
  const cards = places.filter((p) => p.category === id).map(toPlaceCard);
  // Sub-groups (e.g. Water / Air) become headed sections; anything without a group comes first.
  const sections: { id: string; name?: string; items: PlaceCardData[] }[] = [
    { id: "_", items: cards.filter((p) => !p.group || !category.groups?.some((g) => g.id === p.group)) },
    ...(category.groups ?? []).map((g) => ({ id: g.id, name: g.name, items: cards.filter((p) => p.group === g.id) })),
  ].filter((s) => s.items.length);
  const others = categories.filter((c) => c.id !== id).map(lite);

  return (
    <>
      <section className="px-3 pt-3">
        <div
          className="contours relative isolate mx-auto max-w-[1400px] overflow-hidden rounded-[var(--radius-panel)] px-5 pb-10 pt-28 text-white sm:px-10 sm:pb-14 sm:pt-32"
          style={{ background: `linear-gradient(135deg, ${hex}, color-mix(in oklab, ${hex} 60%, black))` }}
        >
          <Link href="/experiences" className="inline-flex items-center gap-1 text-sm text-white/85 hover:text-white">
            <ChevronLeft className="h-4 w-4" /> All experiences
          </Link>
          <span className="mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-white/15">
            <CategoryIcon icon={category.icon} className="h-7 w-7" />
          </span>
          <h1 className="display mt-4 max-w-4xl text-4xl sm:text-6xl">{category.name}</h1>
          <p className="mt-4 max-w-xl text-white/90">{category.tagline}</p>
          <p className="mt-3 text-sm font-semibold text-white/80">
            {cards.length} {cards.length === 1 ? "place" : "places"} · Tick the ones you&apos;d like, and mix with other topics
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-3 py-10 sm:px-6 sm:py-14">
        {sections.length === 0 && (
          <p className="rounded-[var(--radius-panel)] bg-card p-8 text-center text-muted">
            No places here yet. Ask us, and we&apos;ll plan it for you.
          </p>
        )}
        {sections.length > 0 && <TopicPlaces category={cat} sections={sections} categories={categories.map(lite)} />}
        <TailorMadeBanner className="mt-10" />

        <section className="mt-16">
          <h2 className="font-display text-lg font-extrabold uppercase">Mix in other topics</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {others.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/experiences/type/${c.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3.5 py-2 text-xs font-semibold transition-colors hover:bg-white"
                  style={{ color: colorOf(c), borderColor: `color-mix(in oklab, ${colorOf(c)} 35%, white)` }}
                >
                  <CategoryIcon icon={c.icon} className="h-3.5 w-3.5" /> {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/experiences" className="inline-flex items-center gap-1 rounded-full bg-ink px-3.5 py-2 text-xs font-semibold text-white">
                All topics <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
