"use client";

import { Check, Plus } from "lucide-react";
import { planner, usePlanner, type PlannedPlace } from "./store";

/** Adds a place to (or removes it from) the visitor's custom trip. */
export function AddToTrip({ place, className = "", size = "md" }: { place: PlannedPlace; className?: string; size?: "sm" | "md" }) {
  const added = usePlanner().some((p) => p.id === place.id);
  return (
    <button
      type="button"
      onClick={() => planner.toggle(place)}
      aria-pressed={added}
      aria-label={added ? `Remove ${place.name} from my trip` : `Add ${place.name} to my trip`}
      className={`relative z-10 inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full font-semibold transition-colors ${
        size === "sm" ? "px-3 py-1.5 text-[11px]" : "px-4 py-2 text-xs"
      } ${added ? "bg-moss text-white hover:bg-moss-dark" : "border border-ink/80 bg-card text-ink hover:bg-ink hover:text-white"} ${className}`}
    >
      {added ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Plus className="h-3.5 w-3.5" aria-hidden />}
      {added ? "Added" : "Add to my trip"}
    </button>
  );
}
