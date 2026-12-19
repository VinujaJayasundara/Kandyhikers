"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronUp, MessageCircle, Route, Trash2, X } from "lucide-react";
import type { CategoryLite } from "@/data/explore";
import { whatsappLink } from "@/data/site";
import { CategoryBadge } from "../CategoryIcon";
import { planner, usePlanner, type PlannedPlace } from "./store";

/** WhatsApp text for a custom trip quote. */
export function planMessage(items: PlannedPlace[], categories: CategoryLite[]) {
  const name = (id: string) => categories.find((c) => c.id === id)?.name;
  const lines = items.map((p) => `• ${p.name}${name(p.category) ? ` (${name(p.category)})` : ""}`);
  return `Hi! I'd like a custom quote for a trip with these places:\n${lines.join("\n")}\n\nDates, group size and pickup: `;
}

/** Floating "My trip" bar + list. Hidden until something is added, and on the contact, admin and topic pages (those have their own bar). */
export function PlannerBar({ categories }: { categories: CategoryLite[] }) {
  const items = usePlanner();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  if (!items.length || pathname.startsWith("/contact") || pathname.startsWith("/admin") || pathname.startsWith("/experiences/type/")) return null;

  const cat = (id: string) => categories.find((c) => c.id === id);
  const n = items.length;

  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-3 z-40 flex justify-start sm:inset-x-auto sm:left-6 sm:bottom-6">
      <div className="pointer-events-auto w-[calc(100%-4.5rem)] max-w-sm sm:w-96">
        {open && (
          <div
            id="my-trip"
            className="mb-2 max-h-[60svh] overflow-y-auto rounded-[var(--radius-panel)] bg-card p-4 text-ink shadow-2xl ring-1 ring-line"
          >
            <div className="flex items-center justify-between">
              <p className="font-display text-base font-extrabold uppercase">My trip</p>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="rounded-full p-1.5 hover:bg-line">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1 text-xs text-muted">Mix places from any category. We&apos;ll plan the route and send a custom quote.</p>
            <ul className="mt-3 space-y-2">
              {items.map((p) => {
                const c = cat(p.category);
                return (
                  <li key={p.id} className="flex items-start justify-between gap-3 rounded-2xl bg-paper px-3 py-2.5">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-snug">{p.name}</p>
                      {c && <CategoryBadge category={c} variant="soft" className="mt-1 !px-2 !py-0.5 !text-[10px]" />}
                    </div>
                    <button
                      type="button"
                      onClick={() => planner.remove(p.id)}
                      aria-label={`Remove ${p.name}`}
                      className="shrink-0 rounded-full p-1.5 text-muted hover:bg-line hover:text-ink"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 grid gap-2">
              <Link
                href="/contact?plan=1"
                className="rounded-full bg-moss py-3 text-center text-sm font-semibold text-white hover:bg-moss-dark"
              >
                Get a custom quote
              </Link>
              <a
                href={whatsappLink(planMessage(items, categories))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-ink py-3 text-sm font-semibold hover:bg-ink hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden /> Send on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  planner.clear();
                  setOpen(false);
                }}
                className="inline-flex items-center justify-center gap-1.5 py-1 text-xs font-semibold text-muted hover:text-ink"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden /> Clear my trip
              </button>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="my-trip"
          className="flex w-full items-center justify-between gap-3 rounded-full bg-ink py-2.5 pl-4 pr-2.5 text-white shadow-xl"
        >
          <span className="flex items-center gap-2 text-sm font-semibold">
            <Route className="h-4 w-4 text-sun" aria-hidden />
            My trip · {n} {n === 1 ? "place" : "places"}
          </span>
          <span className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold">
            {open ? "Hide" : "View"} <ChevronUp className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
          </span>
        </button>
      </div>
    </div>
  );
}
