"use client";

import { useEffect, useId, useRef, useState } from "react";

/**
 * Footprints that walk behind the mouse pointer inside the parent element, alternating left and
 * right, facing the direction of travel, then fading out. Mouse and pen only (touch is ignored),
 * and off when the visitor prefers reduced motion. Colour comes from currentColor (text-* class).
 *
 * Place it inside a `relative` container, before the content, so the content stays on top:
 *   <section className="relative"> … <FootstepTrail className="text-sun" /> <div className="relative">…</div></section>
 */

type Print = { id: number; x: number; y: number; angle: number; left: boolean };

export function FootstepTrail({
  stride = 34,
  gait = 9,
  size = 22,
  lifetime = 1800,
  maxPrints = 40,
  className = "text-sun",
}: {
  /** Distance in px the pointer must move before the next step. */
  stride?: number;
  /** Sideways gap between left and right feet, in px. */
  gait?: number;
  /** Footprint height in px. */
  size?: number;
  /** How long each print stays before it has faded, in ms. */
  lifetime?: number;
  /** Most prints on screen at once. */
  maxPrints?: number;
  className?: string;
}) {
  const overlay = useRef<HTMLDivElement>(null);
  const [prints, setPrints] = useState<Print[]>([]);

  useEffect(() => {
    const area = overlay.current?.parentElement;
    if (!area || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let last: { x: number; y: number } | null = null;
    let leftFoot = false;
    let nextId = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = area.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (!last) {
        last = { x, y };
        return;
      }
      const dx = x - last.x;
      const dy = y - last.y;
      if (Math.hypot(dx, dy) < stride) return;

      // Direction of travel; each foot sits a little to the side of the path.
      const rad = Math.atan2(dy, dx);
      const side = leftFoot ? -1 : 1;
      const print: Print = {
        id: nextId++,
        x: x + Math.cos(rad + Math.PI / 2) * gait * side,
        y: y + Math.sin(rad + Math.PI / 2) * gait * side,
        angle: (rad * 180) / Math.PI + 90,
        left: leftFoot,
      };
      leftFoot = !leftFoot;
      last = { x, y };
      setPrints((p) => [...p.slice(-(maxPrints - 1)), print]);
    };
    // Start a fresh trail when the pointer comes back, instead of one long jump.
    const onLeave = () => {
      last = null;
    };

    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, [stride, gait, maxPrints]);

  const remove = (id: number) => setPrints((p) => p.filter((pr) => pr.id !== id));

  return (
    <div ref={overlay} aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {prints.map((p) => (
        <Footprint key={p.id} print={p} size={size} lifetime={lifetime} onDone={remove} />
      ))}
    </div>
  );
}

function Footprint({ print, size, lifetime, onDone }: { print: Print; size: number; lifetime: number; onDone: (id: number) => void }) {
  const ref = useRef<SVGSVGElement>(null);
  const maskId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Quick press in, hold, then fade like drying ink.
    const anim = el.animate(
      [
        { opacity: 0, transform: "scale(1.25)" },
        { opacity: 0.85, transform: "scale(1)", offset: 0.08 },
        { opacity: 0.65, offset: 0.55 },
        { opacity: 0, transform: "scale(0.96)" },
      ],
      { duration: lifetime, easing: "ease-out", fill: "forwards" },
    );
    anim.onfinish = () => onDone(print.id);
    return () => anim.cancel();
    // onDone only filters state, so a new function each render doesn't matter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lifetime, print.id]);

  const w = size * 0.5;
  return (
    <div
      className="absolute"
      style={{
        left: print.x - w / 2,
        top: print.y - size / 2,
        width: w,
        height: size,
        transform: `rotate(${print.angle}deg) scaleX(${print.left ? -1 : 1})`,
      }}
    >
      <svg ref={ref} viewBox="0 0 20 40" width={w} height={size} fill="currentColor" style={{ opacity: 0 }}>
        <defs>
          {/* Tread grooves cut out of the sole */}
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="20" height="40">
            <rect width="20" height="40" fill="white" />
            {[5, 8, 11, 14, 17, 20].map((y) => (
              <path key={y} d={`M1 ${y + 1.2} L19 ${y - 0.6}`} stroke="black" strokeWidth="1" strokeLinecap="round" />
            ))}
            {[30, 33, 36].map((y) => (
              <path key={y} d={`M3 ${y} L17 ${y}`} stroke="black" strokeWidth="0.9" strokeLinecap="round" />
            ))}
          </mask>
        </defs>
        <g mask={`url(#${maskId})`}>
          {/* Forefoot */}
          <path d="M10.6 1.2c4.6.2 7.6 3.6 7.6 8.6 0 4.2-1 7.4-1.6 10.6-.4 2-1 3.4-2.8 3.9-1.6.4-4.2.4-6.2.1-2-.4-2.9-1.6-3.3-3.6C3.7 17.7 2 14 2 9.9 2 4.6 5.6 1 10.6 1.2z" />
          {/* Heel */}
          <path d="M5.4 27.4c1.4-.6 3.2-.8 4.8-.8s3.4.2 4.6.8c1 .5 1.4 1.4 1.4 2.8v3.4c0 3.2-2.6 5.4-6 5.4s-6.2-2.2-6.2-5.4v-3.4c0-1.4.4-2.3 1.4-2.8z" />
        </g>
      </svg>
    </div>
  );
}
