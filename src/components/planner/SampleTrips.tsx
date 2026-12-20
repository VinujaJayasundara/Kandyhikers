"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Clock, MapPin, X } from "lucide-react";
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
 * Ready-made example trips. Each card is short; "See the plan" opens a pop-up (a bottom sheet on
 * phones) with the stops and the two actions. "Use this plan" puts every place in the visitor's
 * trip and opens the quote form; "Customise it" adds them so the visitor can tick and untick places.
 */
export function SampleTrips({ trips, categories }: { trips: SampleTripCard[]; categories: CategoryLite[] }) {
  const router = useRouter();
  const plan = usePlanner();
  const inPlan = new Set(plan.map((p) => p.id));
  const cat = (id: string) => categories.find((c) => c.id === id);
  const addAll = (t: SampleTripCard) => t.places.forEach((p) => planner.add(p));
  const dialog = useRef<HTMLDialogElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const open = trips.find((t) => t.id === openId);
  const added = !!open && open.places.length > 0 && open.places.every((p) => inPlan.has(p.id));

  const show = (id: string) => {
    setOpenId(id);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {trips.map((t) => (
          <li key={t.id}>
            <button
              type="button"
              onClick={() => show(t.id)}
              className="group flex h-full w-full flex-col overflow-hidden rounded-[var(--radius-panel)] bg-card text-left shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[16/9] w-full">
                <Image src={t.image} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">
                  <Clock className="h-3.5 w-3.5" aria-hidden /> {t.days}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl font-extrabold uppercase leading-tight">{t.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted">{t.summary}</p>
                <span className="mt-auto flex items-center justify-between gap-3 pt-4 text-sm">
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    {t.places.length > 0 && t.places.every((p) => inPlan.has(p.id)) ? (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-moss-dark">
                        <Check className="h-4 w-4" aria-hidden /> In your trip
                      </span>
                    ) : (
                      <>
                        <MapPin className="h-4 w-4" aria-hidden /> {t.places.length} stops
                      </>
                    )}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-moss px-4 py-2 font-semibold text-white transition-colors group-hover:bg-moss-dark">
                    See the plan <ArrowRight className="h-4 w-4" aria-hidden />
                  </span>
                </span>
              </div>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setOpenId(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-labelledby="sample-trip-title"
        className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[88dvh] w-full max-w-none overflow-hidden rounded-t-3xl bg-card p-0 text-ink shadow-2xl backdrop:bg-black/50 sm:inset-0 sm:m-auto sm:max-w-lg sm:rounded-3xl"
      >
        {open && (
          <div className="flex max-h-[88dvh] flex-col">
            <div className="relative aspect-[16/7] w-full shrink-0">
              <Image src={open.image} alt="" fill sizes="(min-width:640px) 512px, 100vw" className="object-cover" />
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
              <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">
                <Clock className="h-3.5 w-3.5" aria-hidden /> {open.days}
              </span>
            </div>
            <div className="overflow-y-auto overscroll-contain px-5 pb-4 pt-5 sm:px-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-moss">Sample trip</p>
              <h3 id="sample-trip-title" className="mt-1 font-display text-2xl font-extrabold uppercase leading-tight">
                {open.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{open.summary}</p>
              <ol className="mt-5 space-y-2.5 text-sm">
                {open.places.map((p, i) => {
                  const c = cat(p.category);
                  return (
                    <li key={p.id} className="flex items-center gap-3">
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white"
                        style={{ backgroundColor: colorOf(c) }}
                        aria-hidden
                      >
                        {i + 1}
                      </span>
                      <span>
                        {p.name}
                        {c && <span className="text-muted"> · {c.name}</span>}
                      </span>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-5 rounded-xl bg-sand/50 px-4 py-3 text-xs text-muted">
                This is only an example. Use it as it is, or add it to your trip and change the stops to suit you.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2 border-t border-ink/10 px-5 py-4 sm:flex-row sm:px-6">
              <button
                type="button"
                onClick={() => {
                  addAll(open);
                  close();
                  router.push("/contact?plan=1");
                }}
                className="flex-1 rounded-full bg-moss px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-moss-dark"
              >
                Use this plan
              </button>
              <button
                type="button"
                onClick={() => {
                  addAll(open);
                  close();
                }}
                aria-pressed={added}
                className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border px-4 py-3 text-sm font-semibold transition-colors ${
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
        )}
      </dialog>
    </>
  );
}
