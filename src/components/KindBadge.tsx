import { Footprints, Landmark } from "lucide-react";
import { kindLabel, type Kind } from "@/data/catalog";

/** Shared colour classes for hikes (green) and tours (blue), so every badge, tab and chip matches. */
export const kindStyle: Record<Kind, { solid: string; soft: string; dot: string; hover: string }> = {
  hike: { solid: "bg-hike text-white", soft: "bg-hike-soft text-hike-ink", dot: "bg-hike", hover: "hover:bg-hike hover:text-white" },
  tour: { solid: "bg-tour text-white", soft: "bg-tour-soft text-tour-ink", dot: "bg-tour", hover: "hover:bg-tour hover:text-white" },
};

/** "Hike" / "Tour" label. `solid` for photos and dark backgrounds, `soft` for light cards. */
export function KindBadge({ kind, variant = "solid", className = "" }: { kind: Kind; variant?: "solid" | "soft"; className?: string }) {
  const Icon = kind === "hike" ? Footprints : Landmark;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${kindStyle[kind][variant]} ${className}`}
    >
      <Icon className="h-3 w-3" aria-hidden />
      {kindLabel[kind].one}
    </span>
  );
}

/** Small colour key: "● Hikes  ● Tours". */
export function KindLegend({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-4 text-xs font-semibold ${className}`} aria-label="Colour key">
      {(["hike", "tour"] as Kind[]).map((k) => (
        <li key={k} className="flex items-center gap-1.5">
          <span className={`h-2.5 w-2.5 rounded-full ${kindStyle[k].dot}`} aria-hidden />
          {kindLabel[k].many}
        </li>
      ))}
    </ul>
  );
}
