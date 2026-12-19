"use server";

import { headers } from "next/headers";
import { updateTag } from "next/cache";
import { isAdmin, logIn, logOut } from "@/lib/admin";
import { TESTIMONIALS_TAG, moderateTestimonial } from "@/lib/testimonials";
import { SEASONS_TAG, canSaveSeasons, setSeason } from "@/lib/seasons";
import { formatSeason, isIsoDate } from "@/data/seasons";
import { getTrip } from "@/data/trips";

export type LoginState = { error?: string };

// At most 5 login attempts per 10 minutes per IP (in-memory; resets on restart).
const attempts = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  attempts.set(ip, [...recent, now]);
  return recent.length >= 5;
}

export async function adminLogin(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (tooMany(ip)) return { error: "Too many attempts. Try again in a few minutes." };
  const ok = await logIn(String(formData.get("password") ?? ""));
  return ok ? {} : { error: "Wrong password." };
}

export async function adminLogout() {
  await logOut();
}

/** Approve, hide or delete a review. Bound to a review id in the admin page. */
export async function moderate(id: string, action: "approve" | "hide" | "delete") {
  if (!(await isAdmin())) throw new Error("Not signed in");
  await moderateTestimonial(id, action);
  updateTag(TESTIMONIALS_TAG); // refresh the public review lists
}

export type SeasonFormState = { ok?: string; error?: string };

/** Set a seasonal trip's dates (start/end), or clear them. Bound to a trip slug in /admin/seasons. */
export async function saveSeason(slug: string, _prev: SeasonFormState, formData: FormData): Promise<SeasonFormState> {
  if (!(await isAdmin())) return { error: "Please sign in again." };
  if (!getTrip(slug)?.seasonal) return { error: "Unknown trip." };
  if (!canSaveSeasons) return { error: "No database is connected, so dates can't be saved. Add Upstash for Redis in Vercel → Storage." };

  if (formData.get("intent") === "clear") {
    await setSeason(slug, null);
    updateTag(SEASONS_TAG);
    return { ok: "Dates cleared. The site now shows “Next season: dates announced yearly”." };
  }

  const start = String(formData.get("start") ?? "");
  const end = String(formData.get("end") ?? "");
  if (!isIsoDate(start) || !isIsoDate(end)) return { error: "Please choose both a start and an end date." };
  if (end < start) return { error: "The end date must be on or after the start date." };
  if ((Date.parse(end) - Date.parse(start)) / 86_400_000 > 120) return { error: "A season can be at most 120 days long." };

  await setSeason(slug, { start, end });
  updateTag(SEASONS_TAG); // refresh the trip and contact pages
  return { ok: `Saved: ${formatSeason({ start, end })}. Bookings are open for dates in this season until it ends.` };
}
