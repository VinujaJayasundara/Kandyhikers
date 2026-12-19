"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Search, X } from "lucide-react";
import { durationGroups, durationLabel, type DurationGroup } from "@/data/catalog";
import { colorOf, type CategoryLite, type PlaceCardData } from "@/data/explore";
import { CategoryIcon } from "@/components/CategoryIcon";
import { PlaceCard } from "@/components/PlaceCard";
import { TailorMadeCard } from "@/components/ui";

const durations = Object.keys(durationLabel) as DurationGroup[];
/** The "Plan your own trip" card goes after this many places. */
const TAILOR_AT = 5;

/**
 * Every place in every category, with search and filters: categories (pick several), region and duration.
 * The chosen categories are mirrored in the URL (?cat=cultural,safaris) with history.replaceState,
 * so links and the back button keep working without a reload.
 */
export function ExperiencesBrowser({
  places,
  categories,
  regions,
}: {
  places: PlaceCardData[];
  categories: CategoryLite[];
  regions: { value: string; label: string }[];
}) {
  const params = useSearchParams();
  const known = new Set(categories.map((c) => c.id));
  const [cats, setCats] = useState<string[]>(() => (params.get("cat") ?? "").split(",").filter((c) => known.has(c)));
  const [region, setRegion] = useState("all");
  const [duration, setDuration] = useState<DurationGroup | "all">("all");
  const [query, setQuery] = useState("");

  const catById = new Map(categories.map((c) => [c.id, c]));
  const order = new Map(categories.map((c, i) => [c.id, i]));

  const setCatsAndUrl = (next: string[]) => {
    setCats(next);
    const q = next.length ? `?cat=${next.join(",")}` : "";
    window.history.replaceState(null, "", `/experiences${q}`);
  };
  const toggleCat = (id: string) => setCatsAndUrl(cats.includes(id) ? cats.filter((c) => c !== id) : [...cats, id]);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (p: PlaceCardData) => {
    if (!words.length) return true;
    const text = [p.name, p.blurb, p.regionLabel, catById.get(p.category)?.name, ...(p.tags ?? [])].join(" ").toLowerCase();
    return words.every((w) => text.includes(w));
  };

  // (The React Compiler memoizes these; no useMemo needed.)
  const results = places
    .filter(
      (p) =>
        catById.has(p.category) &&
        matches(p) &&
        (!cats.length || cats.includes(p.category)) &&
        (region === "all" || p.region === region) &&
        (duration === "all" || (p.duration ? durationGroups(p.duration).includes(duration) : false)),
    )
    .sort((a, b) => (order.get(a.category) ?? 0) - (order.get(b.category) ?? 0));
  const countFor = (id: string) => places.filter((p) => p.category === id).length;

  const filtered = words.length > 0 || cats.length > 0 || region !== "all" || duration !== "all";
  const clear = () => {
    setQuery("");
    setRegion("all");
    setDuration("all");
    setCatsAndUrl([]);
  };

  const select = "w-full rounded-full border border-field bg-card py-2.5 pl-3.5 pr-2 text-sm sm:w-auto sm:px-4 sm:py-2";

  return (
    <div className="min-w-0">
      {/* Search */}
      <form role="search" onSubmit={(e) => e.preventDefault()} className="relative mb-4 sm:max-w-md">
        <label htmlFor="f-search" className="sr-only">Search places and experiences</label>
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
        <input
          id="f-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search: Sigiriya, waterfall, masks…"
          autoComplete="off"
          enterKeyHint="search"
          className="w-full rounded-full border border-field bg-card py-3 pl-11 pr-11 text-base placeholder:text-muted/80 focus:border-moss focus:outline-none focus:ring-2 focus:ring-moss/30 sm:text-sm [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-line hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        )}
      </form>

      {/* Categories: pick any number. Scrolls sideways on phones so it stays one row. */}
      <div
        role="group"
        aria-label="Categories (choose any)"
        className="-mx-3 flex gap-2 overflow-x-auto px-3 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
      >
        {categories.map((c) => {
          const on = cats.includes(c.id);
          const hex = colorOf(c);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => toggleCat(c.id)}
              aria-pressed={on}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors"
              style={
                on
                  ? { backgroundColor: hex, borderColor: hex, color: "#fff" }
                  : { backgroundColor: "var(--color-card)", borderColor: `color-mix(in oklab, ${hex} 35%, white)`, color: hex }
              }
            >
              {on ? <Check className="h-3.5 w-3.5" aria-hidden /> : <CategoryIcon icon={c.icon} className="h-3.5 w-3.5" />}
              {c.name}
              <span className="opacity-70">{countFor(c.id)}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
        <label className="sr-only" htmlFor="f-region">Region</label>
        <select id="f-region" className={select} value={region} onChange={(e) => setRegion(e.target.value)}>
          <option value="all">All regions</option>
          {regions.map((r) => (
            <option key={r.value} value={r.value}>{r.label}</option>
          ))}
        </select>
        <label className="sr-only" htmlFor="f-dur">Duration</label>
        <select id="f-dur" className={select} value={duration} onChange={(e) => setDuration(e.target.value as DurationGroup | "all")}>
          <option value="all">Any duration</option>
          {durations.map((d) => (
            <option key={d} value={d}>{durationLabel[d]}</option>
          ))}
        </select>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <h2 className="text-sm font-normal text-muted" aria-live="polite">
          {results.length} {results.length === 1 ? "place" : "places"}
          {cats.length > 0 && ` in ${cats.map((c) => catById.get(c)?.name).join(", ")}`}
        </h2>
        {filtered && (
          <button onClick={clear} className="text-sm font-semibold text-moss underline">
            Clear filters
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <div data-reveal-children className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {results.slice(0, TAILOR_AT).map((p) => (
            <PlaceCard key={p.id} place={p} category={catById.get(p.category)!} />
          ))}
          {/* "Plan your own trip" sits among the places, after the first few (or last if there are fewer). */}
          <TailorMadeCard compact />
          {results.slice(TAILOR_AT).map((p) => (
            <PlaceCard key={p.id} place={p} category={catById.get(p.category)!} />
          ))}
        </div>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          <div className="rounded-[var(--radius-panel)] bg-card p-8 text-center text-muted lg:col-span-2">
            {words.length ? <>Nothing matches &ldquo;{query.trim()}&rdquo;.</> : "Nothing matches those filters."}
            <button className="ml-2 font-semibold text-moss underline" onClick={clear}>
              Clear {words.length ? "search" : "filters"}
            </button>
            <p className="mt-2 text-sm">We can still arrange it for you, just ask.</p>
          </div>
          <TailorMadeCard compact />
        </div>
      )}
    </div>
  );
}
