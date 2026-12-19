import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getTrip } from "@/data/trips";
import { adminEnabled, isAdmin } from "@/lib/admin";
import { getAllTestimonialsForAdmin, canSaveTestimonials, type Testimonial } from "@/lib/testimonials";
import { Stars } from "@/components/testimonials/Stars";
import { adminLogout, moderate } from "../actions";
import { LoginForm } from "./LoginForm";
import { ReviewMediaGallery } from "@/components/testimonials/ReviewMediaGallery";

export const metadata: Metadata = {
  title: "Review moderation",
  robots: { index: false, follow: false },
};

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Colombo" });

export default function AdminReviewsPage() {
  return (
    <section className="mx-auto max-w-4xl px-3 pb-20 pt-28 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold uppercase sm:text-4xl">Review moderation</h1>
      <p className="mt-2 text-sm text-muted">
        Also: <Link href="/admin/seasons" className="font-semibold text-moss underline">season dates</Link> for seasonal trips, and{" "}
        <Link href="/admin/catalog" className="font-semibold text-moss underline">categories &amp; places</Link>.
      </p>
      {/* Reads the login cookie, so it renders per request. */}
      <Suspense fallback={<p className="mt-6 text-sm text-muted">Loading…</p>}>
        <Moderation />
      </Suspense>
    </section>
  );
}

async function Moderation() {
  if (!adminEnabled()) {
    return (
      <div className="mt-6 rounded-[var(--radius-panel)] bg-card p-6 text-sm leading-relaxed text-muted">
        <p className="font-semibold text-ink">Moderation is off.</p>
        <p className="mt-2">
          New reviews currently go live straight away. To check them first, set an <code>ADMIN_PASSWORD</code>{" "}
          environment variable (Vercel → Settings → Environment Variables, or <code>.env.local</code> locally) and
          redeploy. New reviews will then wait here until you approve them.
        </p>
      </div>
    );
  }

  if (!(await isAdmin())) return <LoginForm />;

  const all = await getAllTestimonialsForAdmin();
  const pending = all.filter((t) => !t.approved);
  const live = all.filter((t) => t.approved);

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          {pending.length} waiting · {live.length} live
        </p>
        <form action={adminLogout}>
          <button className="text-sm font-semibold text-moss underline">Sign out</button>
        </form>
      </div>
      {!canSaveTestimonials && (
        <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-800">
          No database is connected, so changes can&apos;t be saved here. Add Upstash for Redis in Vercel → Storage.
        </p>
      )}

      <h2 className="mt-10 text-xs font-semibold uppercase tracking-widest text-muted">Waiting for approval</h2>
      {pending.length ? <List items={pending} /> : <p className="mt-3 text-sm text-muted">Nothing to check. 🎉</p>}

      <h2 className="mt-12 text-xs font-semibold uppercase tracking-widest text-muted">Live on the site</h2>
      {live.length ? <List items={live} /> : <p className="mt-3 text-sm text-muted">No live reviews yet.</p>}
    </div>
  );
}

function List({ items }: { items: Testimonial[] }) {
  const btn = "rounded-full px-4 py-2 text-xs font-semibold transition-colors";
  return (
    <ul className="mt-3 space-y-3">
      {items.map((t) => (
        <li key={t.id} className="rounded-[var(--radius-panel)] bg-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Stars rating={t.rating} />
            <span className="text-xs text-muted">{fmt(t.createdAt)}</span>
          </div>
          <p className="mt-3 whitespace-pre-line text-sm">{t.message}</p>
          {t.media && t.media.length > 0 && <ReviewMediaGallery media={t.media} name={t.name} />}
          <p className="mt-3 text-xs text-muted">
            <span className="font-semibold text-ink">{t.name}</span>
            {t.country && ` · ${t.country}`} · {t.trip ? getTrip(t.trip)?.title ?? t.trip : "General review"}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {t.approved ? (
              <form action={moderate.bind(null, t.id, "hide")}>
                <button className={`${btn} border border-line hover:bg-paper`}>Hide from site</button>
              </form>
            ) : (
              <form action={moderate.bind(null, t.id, "approve")}>
                <button className={`${btn} bg-moss text-white hover:bg-moss-dark`}>Approve</button>
              </form>
            )}
            <form action={moderate.bind(null, t.id, "delete")}>
              <button className={`${btn} text-red-700 hover:bg-red-50`}>Delete</button>
            </form>
          </div>
        </li>
      ))}
    </ul>
  );
}
