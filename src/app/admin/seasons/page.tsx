import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { trips } from "@/data/trips";
import { formatSeason, seasonStatus, todayInSriLanka } from "@/data/seasons";
import { adminEnabled, isAdmin } from "@/lib/admin";
import { canSaveSeasons, getSeasons } from "@/lib/seasons";
import { SeasonalBadge } from "@/components/SeasonalBadge";
import { adminLogout } from "../actions";
import { LoginForm } from "../reviews/LoginForm";
import { SeasonForm } from "./SeasonForm";

export const metadata: Metadata = {
  title: "Season dates",
  robots: { index: false, follow: false },
};

export default function AdminSeasonsPage() {
  return (
    <section className="mx-auto max-w-4xl px-3 pb-20 pt-28 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold uppercase sm:text-4xl">Season dates</h1>
      <p className="mt-2 text-sm text-muted">
        Set this year&apos;s dates for seasonal trips. Guests can book dates inside the season until it ends; the rest
        of the year the trip shows “Next season: dates announced yearly”.{" "}
        <Link href="/admin/reviews" className="font-semibold text-moss underline">Review moderation</Link> ·{" "}
        <Link href="/admin/catalog" className="font-semibold text-moss underline">Categories &amp; places</Link>
      </p>
      {/* Reads the login cookie, so it renders per request. */}
      <Suspense fallback={<p className="mt-6 text-sm text-muted">Loading…</p>}>
        <Seasons />
      </Suspense>
    </section>
  );
}

async function Seasons() {
  if (!adminEnabled()) {
    return (
      <div className="mt-6 rounded-[var(--radius-panel)] bg-card p-6 text-sm leading-relaxed text-muted">
        <p className="font-semibold text-ink">Admin is off.</p>
        <p className="mt-2">
          Set an <code>ADMIN_PASSWORD</code> environment variable (Vercel → Settings → Environment Variables, or{" "}
          <code>.env.local</code> locally) and redeploy to manage season dates here.
        </p>
      </div>
    );
  }
  if (!(await isAdmin())) return <LoginForm />;

  const seasons = await getSeasons();
  await connection(); // "today" must be read per request
  const today = todayInSriLanka();
  const seasonal = trips.filter((t) => t.seasonal);

  return (
    <div className="mt-6">
      <div className="flex justify-end">
        <form action={adminLogout}>
          <button className="text-sm font-semibold text-moss underline">Sign out</button>
        </form>
      </div>
      {!canSaveSeasons && (
        <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-800">
          No database is connected, so dates can&apos;t be saved here. Add Upstash for Redis in Vercel → Storage.
        </p>
      )}
      <ul className="mt-4 space-y-4">
        {seasonal.map((t) => {
          const season = seasons[t.slug] ?? null;
          const status = seasonStatus(season, today);
          return (
            <li key={t.slug} className="rounded-[var(--radius-panel)] bg-card p-6">
              <SeasonalBadge variant="soft" />
              <h2 className="mt-3 font-display text-xl font-extrabold uppercase">{t.title}</h2>
              <p className="mt-1 text-sm text-muted">
                Usually {t.seasonal!.usually}.{" "}
                {status.state === "none"
                  ? season
                    ? `Last season (${formatSeason(season)}) is over. The site shows “dates announced yearly”.`
                    : "No dates set. The site shows “dates announced yearly”."
                  : `${status.state === "open" ? "Under way" : "Announced"}: ${formatSeason(status.season)}. Bookings open.`}{" "}
                <Link href={`/experiences/${t.slug}`} className="font-semibold text-moss underline">View page</Link>
              </p>
              <SeasonForm slug={t.slug} season={season} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
