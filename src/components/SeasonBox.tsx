"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { CalendarDays, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/data/site";
import { formatSeason, seasonStatus, todayInSriLanka, type Season } from "@/data/seasons";
import { SeasonalBadge } from "./SeasonalBadge";

const noop = () => () => {};
/** Today's date on the client; null while prerendering (the page is static, so the server can't know "today"). */
const useToday = () => useSyncExternalStore(noop, () => todayInSriLanka(), () => null);

/**
 * Booking panel for seasonal trips. No date picker: either the season the admin announced
 * (bookable until it ends) or "Next season: dates announced yearly" with Register interest.
 */
export function SeasonBox({
  trip,
  seasonal,
  season,
}: {
  trip: { slug: string; title: string };
  seasonal: { usually: string; note: string };
  season: Season | null;
}) {
  const today = useToday();
  // Before hydration, assume announced dates are still current; corrected on the client.
  const status = seasonStatus(season, today ?? "0000-00-00");
  const open = status.state !== "none";

  const btn = "mt-2 flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold transition-colors";
  return (
    <div>
      <SeasonalBadge />
      <p className="mt-4 text-xs text-muted">Usually</p>
      <p className="display text-2xl">{seasonal.usually}</p>

      <div className="mt-4 rounded-xl bg-limited-soft px-4 py-3 text-sm text-limited-ink">
        <p className="flex items-center gap-2 font-semibold">
          <CalendarDays className="h-4 w-4" aria-hidden />
          {open ? (
            <>
              {status.state === "open" ? "Season under way" : "This season"}: {formatSeason(status.season)}
            </>
          ) : (
            "Next season: dates announced yearly"
          )}
        </p>
        <p className="mt-1 text-xs leading-relaxed">
          {open ? "Bookings are open for dates within this season." : seasonal.note}
        </p>
      </div>

      <a
        href={whatsappLink(
          open
            ? `Hi! I'd like to join the ${trip.title} (${formatSeason(status.season)}). Could you share the details?`
            : `Hi! Please let me know when dates for the next ${trip.title} are announced.`,
        )}
        target="_blank"
        rel="noopener noreferrer"
        className={`${btn} mt-6 bg-moss text-white hover:bg-moss-dark`}
      >
        <MessageCircle className="h-4 w-4" aria-hidden /> {open ? "Enquire on WhatsApp" : "Register interest on WhatsApp"}
      </a>
      <Link href={`/contact?trip=${trip.slug}`} className={`${btn} border border-ink hover:bg-ink hover:text-white`}>
        {open ? "Enquire / Book" : "Enquire / Register interest"}
      </Link>
    </div>
  );
}
