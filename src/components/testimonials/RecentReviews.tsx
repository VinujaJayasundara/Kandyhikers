import { trips } from "@/data/trips";
import { REQUIRE_APPROVAL, getTestimonials } from "@/lib/testimonials";
import { Tag } from "@/components/ui";
import { Stars } from "./Stars";
import { TestimonialCard } from "./TestimonialCard";
import { TestimonialForm } from "./TestimonialForm";
import { mediaMode } from "@/lib/reviewMedia";

/**
 * Reviews across all trips, with the review form.
 * Experiences page: latest 6. Home page: `limit={3} sort="top"` (best-rated, then newest) with the form folded away.
 */
export async function RecentReviews({
  limit = 6,
  sort = "latest",
  collapsibleForm = false,
}: {
  limit?: number;
  sort?: "latest" | "top";
  collapsibleForm?: boolean;
}) {
  const all = await getTestimonials(); // newest first
  const ordered = sort === "top" ? [...all].sort((a, b) => b.rating - a.rating) : all; // stable sort keeps newest first per rating
  const latest = ordered.slice(0, limit);
  const avg = all.length ? all.reduce((s, t) => s + t.rating, 0) / all.length : 0;
  const tripOptions = trips.map((t) => ({ slug: t.slug, title: t.title }));
  const blurb = REQUIRE_APPROVAL
    ? "Tell other travellers about your hike or tour. We check new reviews before they go live."
    : "Tell other travellers about your hike or tour. Your review appears here and on the experience's page.";

  return (
    <section id="reviews" className="mx-auto max-w-[1400px] scroll-mt-24 px-3 pb-20 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Tag>Testimonials</Tag>
          <h2 className="display mt-4 text-4xl text-moss-dark sm:text-5xl">What travellers say</h2>
        </div>
        {all.length > 0 && (
          <p className="flex items-center gap-2 text-sm text-muted">
            <Stars rating={avg} />
            <span className="font-semibold text-ink">{avg.toFixed(1)}</span> average from {all.length}{" "}
            {all.length === 1 ? "review" : "reviews"}
          </p>
        )}
      </div>

      {latest.length > 0 ? (
        <div data-reveal-children className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((t) => (
            <TestimonialCard key={t.id} t={t} showTrip />
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-[var(--radius-panel)] bg-card p-8 text-center text-sm text-muted">
          No reviews yet. Travelled with us? We&apos;d love to hear how it went.
        </p>
      )}

      {collapsibleForm ? (
        <details data-reveal className="group mt-4 rounded-[var(--radius-panel)] bg-card p-6 sm:p-10">
          <summary className="flex cursor-pointer list-none flex-col gap-4 sm:flex-row sm:items-center sm:justify-between [&::-webkit-details-marker]:hidden">
            <span>
              <span className="display block text-3xl">Travelled with us?</span>
              <span className="mt-2 block text-sm text-muted">{blurb}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-moss px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-moss-dark sm:self-auto">
              <span className="group-open:hidden">Write a review</span>
              <span className="hidden group-open:inline">Close</span>
            </span>
          </summary>
          <div className="mt-8 border-t border-line pt-8">
            <TestimonialForm tripOptions={tripOptions} mediaMode={mediaMode()} />
          </div>
        </details>
      ) : (
        <div data-reveal className="mt-4 grid gap-8 rounded-[var(--radius-panel)] bg-card p-6 sm:p-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h3 className="display text-3xl">Travelled with us?</h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{blurb}</p>
          </div>
          <TestimonialForm tripOptions={tripOptions} mediaMode={mediaMode()} />
        </div>
      )}
    </section>
  );
}
