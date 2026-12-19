"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, MessageCircle, Mountain } from "lucide-react";
import type { TripStops as Stops } from "@/data/trips";
import { whatsappLink } from "@/data/site";

/**
 * The places on a trip, as cards. With `stops.pick` set (national parks), each card is a checkbox:
 * the guest ticks one or more and sends the list with their enquiry.
 */
export function TripStops({ stops, trip }: { stops: Stops; trip: { slug: string; title: string } }) {
  const [picked, setPicked] = useState<string[]>([]);
  const pick = stops.pick;
  const names = stops.items.filter((s) => picked.includes(s.id)).map((s) => s.name);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <section>
      <h2 className="display text-2xl">{stops.title}</h2>
      {stops.intro && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{stops.intro}</p>}

      <ul data-reveal-children className="mt-6 grid gap-3 sm:grid-cols-2">
        {stops.items.map((s) => {
          const on = picked.includes(s.id);
          const body = (
            <>
              <div className={`relative overflow-hidden bg-moss/10 ${s.image ? "aspect-[16/9]" : "h-16"}`}>
                {s.image ? (
                  <Image src={s.image} alt="" fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" className="object-cover" />
                ) : (
                  // No photo of this place yet: a calm contour tile instead of a stand-in photo.
                  <div className="contours relative isolate flex h-full items-center justify-center" aria-hidden>
                    <Mountain className="h-6 w-6 text-moss/60" />
                  </div>
                )}
                {pick && (
                  <span
                    className={`absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border-2 shadow-sm transition-colors ${
                      on ? "border-moss bg-moss text-white" : "border-white bg-white/85 text-transparent"
                    }`}
                    aria-hidden
                  >
                    <Check className="h-4 w-4" />
                  </span>
                )}
              </div>
              <div className="p-5">
                <p className="font-display text-base font-extrabold uppercase">{s.name}</p>
                {s.meta && <p className="mt-0.5 text-xs font-semibold text-moss">{s.meta}</p>}
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.blurb}</p>
              </div>
            </>
          );
          return (
            <li key={s.id}>
              {pick ? (
                <label
                  className={`block h-full cursor-pointer overflow-hidden rounded-[var(--radius-panel)] bg-card ring-2 transition-shadow has-[:focus-visible]:ring-moss ${
                    on ? "ring-moss" : "ring-transparent hover:ring-line"
                  }`}
                >
                  <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(s.id)} />
                  {body}
                </label>
              ) : (
                <div className="h-full overflow-hidden rounded-[var(--radius-panel)] bg-card">{body}</div>
              )}
            </li>
          );
        })}
      </ul>

      {pick && (
        <div className="sticky bottom-3 z-30 mt-4 rounded-[var(--radius-panel)] bg-ink p-4 text-white shadow-lg sm:p-5" aria-live="polite">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm">
              {names.length ? (
                <>
                  <span className="font-semibold">{names.length} selected:</span> {names.join(", ")}
                </>
              ) : (
                <span className="text-white/80">Tick the {pick.label.toLowerCase()} you&apos;d like to visit.</span>
              )}
            </p>
            <div className="flex shrink-0 gap-2">
              <a
                href={whatsappLink(
                  names.length
                    ? `Hi! I'd like to plan the ${trip.title}. ${pick.label}: ${names.join(", ")}. Could you suggest a plan?`
                    : `Hi! I'd like to plan the ${trip.title}. Could you suggest which ${pick.label.toLowerCase()} to visit?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-paper"
              >
                <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
              </a>
              <Link
                href={`/contact?trip=${trip.slug}${names.length ? `&picks=${encodeURIComponent(names.join(", "))}` : ""}`}
                className="inline-flex items-center rounded-full border border-white/60 px-4 py-2.5 text-sm font-semibold hover:bg-white hover:text-ink"
              >
                Send enquiry
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
