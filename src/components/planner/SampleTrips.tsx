"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Check, Clock } from "lucide-react";
import { colorOf, type CategoryLite } from "@/data/explore";
import { planner, usePlanner, type PlannedPlace } from "./store";

export type SampleTripCard = {
  id: string;
  title: string;
  days: string;
  summary: string;
  image: string;
  places: PlannedPlace[];
};

/**
 * Ready-made example trips. "Use this plan" puts every place in the visitor's trip and opens the
 * quote form; "Customise it" adds them so the visitor can tick and untick places in any topic.
 */
export function SampleTrips({ trips, categories }: { trips: SampleTripCard[]; categories: CategoryLite[] }) {
  const router = useRouter();
  const plan = usePlanner();
  const inPlan = new Set(plan.map((p) => p.id));
  const cat = (id: string) => categories.find((c) => c.id === id);
  const addAll = (t: SampleTripCard) => t.places.forEach((p) => planner.add(p));

  return (
    <ul className="grid gap-3 sm:gap-4 lg:grid-cols-3">
      {trips.map((t) => {
        const added = t.places.length > 0 && t.places.every((p) => inPlan.has(p.id));
        return (
          <li key={t.id} className="flex flex-col overflow-hidden rounded-[var(--radius-panel)] bg-card">
            <div className="relative aspect-[16/9]">
              <Image src={t.image} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">
                <Clock className="h-3.5 w-3.5" aria-hidden /> {t.days}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 className="font-display text-xl font-extrabold uppercase leading-tight">{t.title}</h3>
              <p className="mt-2 text-sm text-muted">{t.summary}</p>
              <ol className="mt-4 space-y-1.5 text-sm">
                {t.places.map((p, i) => {
                  const c = cat(p.category);
                  return (
                    <li key={p.id} className="flex items-center gap-2">
                      <span
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                        style={{ backgroundColor: colorOf(c) }}
                        title={c?.name}
                      >
                        {i + 1}
                      </span>
                      <span className="truncate">{p.name}</span>
                    </li>
                  );
                })}
              </ol>
              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    addAll(t);
                    router.push("/contact?plan=1");
                  }}
                  className="flex-1 rounded-full bg-moss px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-moss-dark"
                >
                  Use this plan
                </button>
                <button
                  type="button"
                  onClick={() => addAll(t)}
                  aria-pressed={added}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
                    added ? "border-moss bg-moss/10 text-moss-dark" : "border-ink hover:bg-ink hover:text-white"
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden /> Added, now customise
                    </>
                  ) : (
                    "Customise it"
                  )}
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
