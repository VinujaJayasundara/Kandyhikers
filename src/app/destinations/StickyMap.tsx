"use client";

import { useEffect, useState } from "react";
import { places, regions } from "@/data/destinations";
import { SriLankaMap, regionColor } from "./SriLankaMap";

/**
 * Map that stays in view beside the destination cards (desktop and tablet only).
 * The pin of the card in the middle of the screen lights up; clicking a pin scrolls to its card.
 */
export function StickyMap() {
  const [active, setActive] = useState(places[0].slug);
  const [hover, setHover] = useState<string | null>(null);

  useEffect(() => {
    const cards = places.map((p) => document.getElementById(p.slug)).filter((el): el is HTMLElement => !!el);
    // A thin band across the middle of the screen: whichever card crosses it is "current".
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  const go = (slug: string) => {
    setActive(slug);
    document.getElementById(slug)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  const place = places.find((p) => p.slug === active)!;

  return (
    <div className="overflow-hidden rounded-[var(--radius-panel)] bg-card shadow-sm">
      <div className="bg-[var(--map-sea)]">
        <SriLankaMap active={active} hover={hover} onSelect={go} onHover={setHover} />
      </div>
      <p className="flex items-center gap-2 px-5 py-3 text-sm" aria-live="polite">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: regionColor[place.region] }} aria-hidden />
        <span className="font-semibold">{place.name}</span>
        <span className="text-muted">· {regions[place.region].label}</span>
      </p>
    </div>
  );
}
