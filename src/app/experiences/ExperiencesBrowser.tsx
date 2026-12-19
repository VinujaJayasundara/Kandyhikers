"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  categories,
  durationGroups,
  durationLabel,
  kindLabel,
  kindOf,
  tourTypes,
  type Category,
  type Difficulty,
  type DurationGroup,
  type Kind,
} from "@/data/catalog";
import type { TripCardData } from "@/data/trips";
import { TripCard } from "@/components/ui";
import { kindStyle } from "@/components/KindBadge";

const difficulties: Difficulty[] = ["Easy", "Moderate", "Moderate to Challenging", "Challenging"];
const durations = Object.keys(durationLabel) as DurationGroup[];
type Sort = "featured" | "price-asc" | "price-desc";
type Show = Kind | "all";

/**
 * Tabs: All / Hikes / Tours, each with the filters that make sense for it.
 *   Hikes: difficulty, duration, region
 *   Tours: type of experience, duration, region
 * Everything filters instantly on the client. The tab and tour type are mirrored in the URL
 * (?kind=hike|tour, ?type=<category>) with history.replaceState, so links still work without a reload.
 * Old links like ?type=hiking or ?type=cultural keep working.
 *
 * `trips` are card-sized summaries from the server (see toCard), not full trip data.
 */
export function ExperiencesBrowser({ trips, regions }: { trips: TripCardData[]; regions: { value: string; label: string }[] }) {
  const params = useSearchParams();
  const typeParam = params.get("type") as Category | null;
  const kindParam = params.get("kind");
  const urlType = typeParam && typeParam in categories ? typeParam : null;
  const show: Show = kindParam === "hike" || kindParam === "tour" ? kindParam : urlType ? kindOf(urlType) : "all";
  const tourType: Category | "all" = urlType && kindOf(urlType) === "tour" ? urlType : "all";

  const [region, setRegion] = useState("all");
  const [duration, setDuration] = useState<DurationGroup | "all">("all");
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [sort, setSort] = useState<Sort>("featured");

  const setUrl = (next: { kind?: Show; type?: Category | "all" }) => {
    const q = new URLSearchParams();
    const k = next.kind ?? show;
    const t = next.type ?? tourType;
    if (k !== "all") q.set("kind", k);
    if (k === "tour" && t !== "all") q.set("type", t);
    const qs = q.toString();
    window.history.replaceState(null, "", qs ? `/experiences?${qs}` : "/experiences");
  };

  const setShow = (k: Show) => {
    if (k !== "hike") setDifficulty("all"); // difficulty is a hike-only filter
    setUrl({ kind: k, type: "all" });
  };

  // (The React Compiler memoizes these; no useMemo needed.)
  const counts = { all: trips.length, hike: trips.filter((t) => t.kind === "hike").length, tour: trips.filter((t) => t.kind === "tour").length };

  const results = (() => {
    const list = trips.filter(
      (t) =>
        (show === "all" || t.kind === show) &&
        (show !== "tour" || tourType === "all" || t.category === tourType) &&
        (show !== "hike" || difficulty === "all" || t.difficulty === difficulty) &&
        (region === "all" || (t.regions as string[]).includes(region)) &&
        (duration === "all" || durationGroups(t.duration).includes(duration)),
    );
    if (sort === "featured") return [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    // Trips without a price go last.
    const p = (x: number | null) => x ?? (sort === "price-asc" ? Infinity : -Infinity);
    return [...list].sort((a, b) => (sort === "price-asc" ? p(a.priceFrom) - p(b.priceFrom) : p(b.priceFrom) - p(a.priceFrom)));
  })();

  const filtered = region !== "all" || duration !== "all" || difficulty !== "all" || tourType !== "all";
  const clear = () => {
    setRegion("all");
    setDuration("all");
    setDifficulty("all");
    setUrl({ type: "all" });
  };

  const select = "w-full rounded-full border border-field bg-card py-2.5 pl-3.5 pr-2 text-sm sm:w-auto sm:px-4 sm:py-2";
  const noun =
    show === "all"
      ? results.length === 1 ? "experience" : "experiences"
      : (results.length === 1 ? kindLabel[show].one : kindLabel[show].many).toLowerCase();

  return (
    <div className="min-w-0">
      {/* All / Hikes / Tours */}
      <div role="group" aria-label="Show" className="flex flex-wrap gap-2">
        {(["all", "hike", "tour"] as Show[]).map((k) => {
          const active = show === k;
          const on = k === "all" ? "bg-ink text-white" : kindStyle[k].solid;
          return (
            <button
              key={k}
              onClick={() => setShow(k)}
              aria-pressed={active}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition-colors ${
                active ? on : "bg-card text-muted hover:text-ink"
              }`}
            >
              {k !== "all" && <span className={`h-2 w-2 rounded-full ${active ? "bg-white" : kindStyle[k].dot}`} aria-hidden />}
              {k === "all" ? "All" : kindLabel[k].many}
              <span className="opacity-70">{counts[k]}</span>
            </button>
          );
        })}
      </div>

      {/* Filters for the chosen tab */}
      <div className="relative mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
        {show === "tour" && (
          <>
            <label className="sr-only" htmlFor="f-type">Type of experience</label>
            <select id="f-type" className={select} value={tourType} onChange={(e) => setUrl({ type: e.target.value as Category | "all" })}>
              <option value="all">All tour types</option>
              {tourTypes.map((c) => (
                <option key={c} value={c}>{categories[c].label}</option>
              ))}
            </select>
          </>
        )}
        {show === "hike" && (
          <>
            <label className="sr-only" htmlFor="f-diff">Difficulty</label>
            <select id="f-diff" className={select} value={difficulty} onChange={(e) => setDifficulty(e.target.value as Difficulty | "all")}>
              <option value="all">Any difficulty</option>
              {difficulties.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </>
        )}
        <label className="sr-only" htmlFor="f-dur">Duration</label>
        <select id="f-dur" className={select} value={duration} onChange={(e) => setDuration(e.target.value as DurationGroup | "all")}>
          <option value="all">Any duration</option>
          {durations.map((d) => (
            <option key={d} value={d}>{durationLabel[d]}</option>
          ))}
        </select>
        <label className="sr-only" htmlFor="f-region">Region</label>
        <select id="f-region" className={select} value={region} onChange={(e) => setRegion(e.target.value)}>
          <option value="all">All regions</option>
          {regions.map((r) => (
            <option key={r.value} value={r.value}>{r.label}</option>
          ))}
        </select>
        <label className="sr-only" htmlFor="f-sort">Sort</label>
        <select id="f-sort" className={`${select} ${show === "all" ? "col-span-2" : ""} sm:ml-auto`} value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
          <option value="featured">Sort: Popular</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <h2 className="text-sm font-normal text-muted" aria-live="polite">
          {results.length} {noun}
        </h2>
        {filtered && (
          <button onClick={clear} className="text-sm font-semibold text-moss underline">
            Clear filters
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <div data-reveal-children className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((t) => (
            <TripCard key={t.slug} trip={t} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-[var(--radius-panel)] bg-card p-12 text-center text-muted">
          Nothing matches those filters.
          <button className="ml-2 font-semibold text-moss underline" onClick={clear}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
