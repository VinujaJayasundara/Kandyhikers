import { CalendarClock } from "lucide-react";

/** "Seasonal – Limited Time" label for trips that only run part of the year. */
export function SeasonalBadge({ variant = "solid", className = "" }: { variant?: "solid" | "soft"; className?: string }) {
  const style = variant === "solid" ? "bg-limited text-white" : "bg-limited-soft text-limited-ink";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${style} ${className}`}
    >
      <CalendarClock className="h-3 w-3" aria-hidden />
      Seasonal – Limited Time
    </span>
  );
}
