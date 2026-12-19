"use client";

import { useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { MessageCircle, Mail } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import { formatSeason, seasonStatus, todayInSriLanka, type Season } from "@/data/seasons";

export type EnquiryTrip = {
  slug: string;
  title: string;
  /** Seasonal trips: the announced season, or null if dates aren't out yet. */
  seasonal?: { season: Season | null };
  /** What guests can pick on the trip page (e.g. "National parks"). */
  pickLabel?: string;
};

const noop = () => () => {};

/**
 * No backend yet: the form builds a message and hands it to WhatsApp or the
 * visitor's email app. Swap `send` for a POST to an API route / Formspree later.
 * `trips` is just slug + title, passed from the server page.
 */
export function EnquiryForm({ trips }: { trips: EnquiryTrip[] }) {
  const params = useSearchParams();
  const tripParam = params.get("trip");
  const initialTrip = trips.some((t) => t.slug === tripParam) ? tripParam! : "";
  // Choices ticked on the trip page (e.g. national parks), passed as ?picks=Yala, Wilpattu
  const picks = (params.get("picks") ?? "").slice(0, 300);
  const today = useSyncExternalStore(noop, () => todayInSriLanka(), () => null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    trip: initialTrip,
    date: "",
    guests: "2",
    pickup: "",
    message: "",
  });
  const [error, setError] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const selected = trips.find((t) => t.slug === form.trip);
  const pickLabel = selected?.pickLabel && picks && selected.slug === initialTrip ? selected.pickLabel : "";
  // Seasonal trip: dates only inside the announced season; otherwise no date at all (register interest).
  const status = selected?.seasonal ? seasonStatus(selected.seasonal.season, today ?? "0000-00-00") : null;
  const seasonOpen = status && status.state !== "none" ? status.season : null;
  const registerInterest = Boolean(status && !seasonOpen);
  const minDate = seasonOpen ? (today && today > seasonOpen.start ? today : seasonOpen.start) : today ?? undefined;
  const maxDate = seasonOpen?.end;

  const buildMessage = () => {
    const trip = selected;
    return [
      `Hi, I'm ${form.name}.`,
      trip ? `I'm interested in: ${trip.title}.` : "I'd like help planning a trip.",
      registerInterest && "Please let me know when dates for the next season are announced.",
      seasonOpen && `Season: ${formatSeason(seasonOpen)}`,
      pickLabel && `${pickLabel}: ${picks}`,
      !registerInterest && form.date && `Preferred date: ${form.date}`,
      `Guests: ${form.guests}`,
      form.pickup && `Pickup from: ${form.pickup}`,
      form.email && `Email: ${form.email}`,
      form.message && `\n${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const send = (via: "whatsapp" | "email") => (e: React.MouseEvent) => {
    e.preventDefault();
    const formEl = (e.currentTarget as HTMLButtonElement).form!;
    if (!formEl.reportValidity()) return;
    if (!form.name.trim()) return setError("Please add your name.");
    if (seasonOpen && form.date && (form.date < seasonOpen.start || form.date > seasonOpen.end))
      return setError(`Please choose a date within the season (${formatSeason(seasonOpen)}).`);
    setError("");
    const text = buildMessage();
    if (via === "whatsapp") {
      window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    } else {
      const subject = encodeURIComponent(`Trip enquiry from ${form.name}`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(text)}`;
    }
  };

  const field = "mt-1.5 w-full rounded-2xl border border-field bg-paper px-4 py-3 text-base outline-none focus:border-moss focus:ring-2 focus:ring-moss/30 sm:text-sm";
  const label = "text-xs font-semibold uppercase tracking-widest text-muted";

  return (
    <form className="grid gap-5 sm:grid-cols-2" noValidate={false}>
      <div>
        <label htmlFor="c-name" className={label}>Name</label>
        <input id="c-name" required autoComplete="name" className={field} value={form.name} onChange={set("name")} />
      </div>
      <div>
        <label htmlFor="c-email" className={label}>Email (optional)</label>
        <input id="c-email" type="email" autoComplete="email" className={field} value={form.email} onChange={set("email")} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-trip" className={label}>Experience</label>
        <select id="c-trip" className={field} value={form.trip} onChange={set("trip")}>
          <option value="">Not sure yet, help me choose</option>
          {trips.map((t) => (
            <option key={t.slug} value={t.slug}>{t.title}</option>
          ))}
        </select>
      </div>
      {pickLabel && (
        <p className="rounded-2xl bg-moss/10 px-4 py-3 text-sm sm:col-span-2">
          <span className="font-semibold">{pickLabel}:</span> {picks}
        </p>
      )}
      {registerInterest ? (
        <p className="rounded-2xl bg-limited-soft px-4 py-3 text-sm text-limited-ink">
          <span className="font-semibold">Next season: dates announced yearly.</span> Register your interest and
          we&apos;ll tell you as soon as dates are set.
        </p>
      ) : (
        <div>
          <label htmlFor="c-date" className={label}>
            Preferred date{seasonOpen && " (within the season)"}
          </label>
          <input
            id="c-date"
            type="date"
            className={field}
            value={form.date}
            min={minDate}
            max={maxDate}
            onChange={set("date")}
          />
          {seasonOpen && <p className="mt-1.5 text-xs text-muted">Season: {formatSeason(seasonOpen)}</p>}
        </div>
      )}
      <div>
        <label htmlFor="c-guests" className={label}>Guests</label>
        <input id="c-guests" type="number" min={1} max={30} className={field} value={form.guests} onChange={set("guests")} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-pickup" className={label}>Pickup location (optional)</label>
        <input
          id="c-pickup"
          list="c-pickup-options"
          className={field}
          placeholder="Airport, Kandy, or your hotel anywhere in Sri Lanka"
          value={form.pickup}
          onChange={set("pickup")}
        />
        <datalist id="c-pickup-options">
          {site.pickup.points.map((p) => (
            <option key={p} value={p} />
          ))}
        </datalist>
        <p className="mt-1.5 text-xs text-muted">{site.pickup.line}</p>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-msg" className={label}>Anything we should know?</label>
        <textarea
          id="c-msg"
          rows={5}
          className={field}
          placeholder="Fitness level, dietary needs, questions…"
          value={form.message}
          onChange={set("message")}
        />
      </div>

      {error && <p className="text-sm text-red-700 sm:col-span-2" role="alert">{error}</p>}

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
        <button
          type="submit"
          onClick={send("whatsapp")}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-moss py-3.5 text-sm font-semibold text-white transition-colors hover:bg-moss-dark"
        >
          <MessageCircle className="h-4 w-4" /> {registerInterest ? "Register interest on WhatsApp" : "Send on WhatsApp"}
        </button>
        <button
          type="button"
          onClick={send("email")}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ink py-3.5 text-sm font-semibold transition-colors hover:bg-ink hover:text-white"
        >
          <Mail className="h-4 w-4" /> Send by email
        </button>
      </div>
      <p className="text-xs text-muted sm:col-span-2">No payment needed to enquire. We usually reply within a few hours.</p>
    </form>
  );
}
