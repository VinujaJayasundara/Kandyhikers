"use client";

import { useActionState } from "react";
import { saveSeason, type SeasonFormState } from "../actions";
import type { Season } from "@/data/seasons";

export function SeasonForm({ slug, season }: { slug: string; season: Season | null }) {
  const [state, action, pending] = useActionState(saveSeason.bind(null, slug), {} as SeasonFormState);
  const field = "mt-1.5 w-full rounded-2xl border border-field bg-paper px-4 py-3 text-base outline-none focus:border-moss focus:ring-2 focus:ring-moss/30 sm:text-sm";
  const label = "text-xs font-semibold uppercase tracking-widest text-muted";

  return (
    <form action={action} className="mt-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${slug}-start`} className={label}>Season starts</label>
          <input id={`${slug}-start`} name="start" type="date" defaultValue={season?.start} className={field} />
        </div>
        <div>
          <label htmlFor={`${slug}-end`} className={label}>Season ends</label>
          <input id={`${slug}-end`} name="end" type="date" defaultValue={season?.end} className={field} />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          name="intent"
          value="save"
          disabled={pending}
          className="rounded-full bg-moss px-5 py-2.5 text-sm font-semibold text-white hover:bg-moss-dark disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save dates"}
        </button>
        {season && (
          <button
            name="intent"
            value="clear"
            disabled={pending}
            className="rounded-full border border-ink px-5 py-2.5 text-sm font-semibold hover:bg-ink hover:text-white disabled:opacity-60"
          >
            Clear dates
          </button>
        )}
      </div>
      {state.ok && <p role="status" className="mt-3 text-sm font-semibold text-moss-dark">{state.ok}</p>}
      {state.error && <p role="alert" className="mt-3 text-sm text-red-700">{state.error}</p>}
    </form>
  );
}
