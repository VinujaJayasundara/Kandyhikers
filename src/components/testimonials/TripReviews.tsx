import { REQUIRE_APPROVAL, getTestimonials } from "@/lib/testimonials";
import { Stars } from "./Stars";
import { TestimonialCard } from "./TestimonialCard";
import { TestimonialForm } from "./TestimonialForm";
import { mediaMode } from "@/lib/reviewMedia";
import { ChevronDown } from "lucide-react";

/** Reviews block for a single trip page: summary, list, and the add-a-review form. */
export async function TripReviews({ trip, title }: { trip: string; title: string }) {
  const list = await getTestimonials(trip);
  const avg = list.length ? list.reduce((s, t) => s + t.rating, 0) / list.length : 0;

  return (
    <section id="reviews" className="mt-20 scroll-mt-24">
      {/* Collapsed by default: just the rating summary. Tap to show the reviews and the form. */}
      <details className="group rounded-[var(--radius-panel)] bg-card">
        <summary className="flex cursor-pointer list-none flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 [&::-webkit-details-marker]:hidden">
          <div>
            <h2 className="display text-2xl text-moss-dark sm:text-3xl">Traveller reviews</h2>
            {list.length > 0 ? (
              <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted">
                <Stars rating={avg} />
                <span className="font-semibold text-ink">{avg.toFixed(1)}</span> from {list.length}{" "}
                {list.length === 1 ? "review" : "reviews"}
              </p>
            ) : (
              <p className="mt-2 text-sm text-muted">No reviews yet. Be the first to share how it went.</p>
            )}
          </div>
          <span className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full border border-ink px-5 py-2.5 text-sm font-semibold transition-colors group-hover:bg-ink group-hover:text-white sm:self-auto">
            <span className="group-open:hidden">{list.length > 0 ? "Show reviews" : "Write a review"}</span>
            <span className="hidden group-open:inline">Hide reviews</span>
            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden />
          </span>
        </summary>

        <div className="rounded-b-[var(--radius-panel)] border-t border-line bg-paper/70 p-3 sm:p-6">
          {list.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((t) => (
                <TestimonialCard key={t.id} t={t} />
              ))}
            </div>
          )}

          <div className={`rounded-[var(--radius-panel)] bg-card p-6 sm:p-8 ${list.length > 0 ? "mt-6" : ""}`}>
            <h3 className="display text-2xl">Share your experience</h3>
            <p className="mt-2 text-sm text-muted">
              Done the {title}? Your review helps other travellers choose their adventure.
              {REQUIRE_APPROVAL && " We check new reviews before they go live."}
            </p>
            <div className="mt-6">
              <TestimonialForm trip={trip} mediaMode={mediaMode()} />
            </div>
          </div>
        </div>
      </details>
    </section>
  );
}
