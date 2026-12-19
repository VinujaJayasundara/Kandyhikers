// Season dates and booking status. Client-safe (no server imports).

/** A season as set by the admin. Dates are "YYYY-MM-DD" (Sri Lanka calendar days). */
export type Season = { start: string; end: string };

export type SeasonStatus =
  | { state: "none" } // no dates announced (or the last season is over)
  | { state: "upcoming" | "open"; season: Season };

/** Today's date in Sri Lanka as "YYYY-MM-DD". */
export const todayInSriLanka = (now = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Colombo" }).format(now);

/**
 * Bookings are open from the moment dates are announced until the season ends:
 * "upcoming" before the start date, "open" while it runs, "none" once it's over.
 */
export function seasonStatus(season: Season | null, today: string): SeasonStatus {
  if (!season || today > season.end) return { state: "none" };
  return { state: today < season.start ? "upcoming" : "open", season };
}

/** "2 Jun – 15 Jul 2027" */
export function formatSeason({ start, end }: Season) {
  const d = (s: string) => new Date(`${s}T00:00:00Z`);
  const sameYear = start.slice(0, 4) === end.slice(0, 4);
  const dayMonth = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  const full = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  return `${(sameYear ? dayMonth : full).format(d(start))} – ${full.format(d(end))}`;
}

export const isIsoDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(`${s}T00:00:00Z`));
