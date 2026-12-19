"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Clock, MapPin, MessageCircle } from "lucide-react";
import { colorOf, type CategoryLite, type PlaceCardData } from "@/data/explore";
import { whatsappLink } from "@/data/site";
import { PlacePlaceholder } from "@/components/PlaceCard";
import { SeasonalBadge } from "@/components/SeasonalBadge";
import { planner, usePlanner } from "./store";
import { planMessage } from "./PlannerBar";

type Section = { id: string; name?: string; items: PlaceCardData[] };

/**
 * The places inside one topic, as tick-able cards (same idea as the national-park picker on the
 * safari tour). Ticking a card adds it to the visitor's trip, so places from several topics can be
 * combined; the sticky bar sends the whole list as a quote request.
 */
export function TopicPlaces({
  category,
  sections,
  categories,
}: {
  category: CategoryLite;
  sections: Section[];
  categories: CategoryLite[];
}) {
  const plan = usePlanner();
  const hex = colorOf(category);
  const picked = new Set(plan.map((p) => p.id));
  const here = plan.filter((p) => p.category === category.id);
  const elsewhere = plan.length - here.length;

  return (
    <>
      {sections.map((s, i) => (
        <section key={s.id} className={i ? "mt-12" : ""}>
          {s.name && (
            <h2 className="mb-5 flex items-center gap-2 font-display text-2xl font-extrabold uppercase" style={{ color: hex }}>
              {s.name}
              <span className="text-sm font-semibold text-muted">{s.items.length}</span>
            </h2>
          )}
          <ul data-reveal-children className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {s.items.map((p) => {
              const on = picked.has(p.id);
              const meta = [p.regionLabel, p.duration].filter(Boolean);
              return (
                <li key={p.id}>
                  <label
                    className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[var(--radius-panel)] bg-card ring-2 transition-shadow has-[:focus-visible]:ring-offset-2"
                    style={{ ["--tw-ring-color" as string]: on ? hex : "transparent" }}
                  >
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={on}
                      onChange={() => planner.toggle({ id: p.id, name: p.name, category: p.category })}
                    />
                    <div className="relative aspect-[16/9] overflow-hidden">
                      {p.image ? (
                        <Image
                          src={p.image}
                          alt=""
                          fill
                          sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <PlacePlaceholder category={category} />
                      )}
                      {p.seasonal && <SeasonalBadge className="absolute left-3 top-3 shadow-sm" />}
                      <span
                        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-sm transition-colors"
                        style={on ? { backgroundColor: hex, borderColor: hex, color: "#fff" } : { backgroundColor: "rgb(255 255 255 / .85)", borderColor: "#fff", color: "transparent" }}
                        aria-hidden
                      >
                        <Check className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="font-display text-base font-extrabold uppercase leading-tight">{p.name}</p>
                      {meta.length > 0 && (
                        <p className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs font-semibold" style={{ color: hex }}>
                          {p.regionLabel && (
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5" aria-hidden /> {p.regionLabel}
                            </span>
                          )}
                          {p.duration && (
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" aria-hidden /> {p.duration}
                            </span>
                          )}
                        </p>
                      )}
                      <p className="mt-2 text-sm leading-relaxed text-muted">{p.blurb}</p>
                      {p.tags && (
                        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tags">
                          {p.tags.map((t) => (
                            <li key={t} className="rounded-full bg-moss/10 px-2.5 py-0.5 text-[11px] font-semibold text-moss-dark">{t}</li>
                          ))}
                        </ul>
                      )}
                      <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-xs">
                        <span className="font-semibold" style={{ color: on ? hex : undefined }}>
                          {on ? "In your trip" : "Tick to add to your trip"}
                        </span>
                        {p.href && (
                          <Link
                            href={p.href}
                            className="relative z-10 inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 font-semibold text-white hover:bg-moss"
                          >
                            Details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                          </Link>
                        )}
                      </div>
                    </div>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      {/* Sticky summary, like the national-park picker */}
      {/* Right padding keeps the buttons clear of the floating WhatsApp button. */}
      <div className="sticky bottom-3 z-30 mt-6 rounded-[var(--radius-panel)] bg-ink p-4 pr-[4.75rem] text-white shadow-lg sm:p-5 sm:pr-24" aria-live="polite">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">
            {here.length ? (
              <>
                <span className="font-semibold">{here.length} selected:</span> {here.map((p) => p.name).join(", ")}
                {elsewhere > 0 && <span className="text-white/75"> · +{elsewhere} from other topics</span>}
              </>
            ) : (
              <span className="text-white/80">
                Tick the places you&apos;d like to visit.
                {elsewhere > 0 && ` ${elsewhere} already in your trip from other topics.`}
              </span>
            )}
          </p>
          <div className="flex shrink-0 flex-wrap gap-2">
            <a
              href={whatsappLink(
                plan.length
                  ? planMessage(plan, categories)
                  : `Hi! I'd like a custom quote for ${category.name}. Could you suggest a plan?`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2.5 text-xs font-semibold text-ink hover:bg-paper sm:px-4 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
            </a>
            <Link
              href="/contact?plan=1"
              className="inline-flex items-center rounded-full border border-white/60 px-3.5 py-2.5 text-xs font-semibold hover:bg-white hover:text-ink sm:px-4 sm:text-sm"
            >
              Get a custom quote
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
