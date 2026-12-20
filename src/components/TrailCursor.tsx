"use client";

import { useEffect, useRef } from "react";

/**
 * TrailCursor — a hiking-themed custom cursor + click animation.
 *
 * Cursor:  a small dot with a compass ring that follows smoothly; the ring's
 *          needle points the way the mouse is moving. Over links/buttons the
 *          ring grows and shows a little mountain.
 * Click:   topo-map contour ripples spread out and a trail flag pops up.
 *
 * Used once, in the root layout. Add data-cursor="hover" to any element to get the
 * hover state, or data-cursor="none" to show the normal system cursor there.
 *
 * Only runs on mouse/trackpad devices. Touch screens keep normal behaviour,
 * and people with reduced motion get the cursor without the click effects.
 */

export interface TrailCursorProps {
  /** Main colour (dot, ring, contours). */
  color?: string;
  /** Accent colour (needle, flag). */
  accent?: string;
  /** Ring diameter in px. */
  size?: number;
  /** 0–1, how quickly the ring catches up with the dot. */
  smoothing?: number;
  /** Show contour ripples + flag on click. */
  clickEffect?: boolean;
}

const HOVER_SELECTOR =
  'a, button, [role="button"], summary, label, select, [data-cursor="hover"]';
const TEXT_SELECTOR =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable="true"]';

export function TrailCursor({
  color = "#1f6b4a", // site moss green
  accent = "#e07a2e",
  size = 22,
  smoothing = 0.18,
  clickEffect = true,
}: TrailCursorProps) {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const fxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const needle = needleRef.current!;
    const fx = fxRef.current!;

    document.documentElement.classList.add("trail-cursor-on");

    let mx = -100, my = -100; // mouse
    let rx = -100, ry = -100; // ring
    let heading = 0;
    let visible = false;
    let state: "idle" | "hover" | "text" | "native" = "idle";
    let pressed = false;
    let raf = 0;

    const apply = () => {
      ring.dataset.state = state;
      ring.dataset.pressed = String(pressed);
      dot.dataset.state = state;
      const hide = !visible || state === "native";
      ring.style.opacity = hide ? "0" : "1";
      dot.style.opacity = hide || state === "text" ? "0" : "1";
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        rx = mx;
        ry = my;
        apply();
      }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    };

    const onOver = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t?.closest) return;
      let next: typeof state = "idle";
      if (t.closest('[data-cursor="none"]')) next = "native";
      else if (t.closest(TEXT_SELECTOR)) next = "text";
      else if (t.closest(HOVER_SELECTOR)) next = "hover";
      if (next !== state) {
        state = next;
        apply();
      }
    };

    const onLeaveWindow = () => {
      visible = false;
      apply();
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pressed = true;
      apply();
      if (clickEffect && !reduced && state !== "text" && state !== "native") {
        spawnClick(fx, e.clientX, e.clientY, color, accent);
      }
    };
    const onUp = () => {
      pressed = false;
      apply();
    };

    const loop = () => {
      const k = reduced ? 1 : smoothing;
      const dx = mx - rx;
      const dy = my - ry;
      rx += dx * k;
      ry += dy * k;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;

      // Needle turns toward the direction of travel.
      if (Math.hypot(dx, dy) > 1.5) {
        const target = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        const diff = ((target - heading + 540) % 360) - 180;
        heading += diff * 0.2;
        needle.style.transform = `rotate(${heading}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeaveWindow);
    window.addEventListener("blur", onLeaveWindow);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("trail-cursor-on");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeaveWindow);
      window.removeEventListener("blur", onLeaveWindow);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [color, accent, smoothing, clickEffect]);

  const r = size / 2;

  return (
    <>
      <style>{`
        @media (pointer: fine) {
          html.trail-cursor-on, html.trail-cursor-on * { cursor: none !important; }
          html.trail-cursor-on [data-cursor="none"], html.trail-cursor-on [data-cursor="none"] * { cursor: auto !important; }
          html.trail-cursor-on input:not([type="checkbox"]):not([type="radio"]):not([type="range"]),
          html.trail-cursor-on textarea, html.trail-cursor-on [contenteditable="true"] { cursor: text !important; }
        }
        .tc-ring { transition: opacity .2s; }
        /* thin white halo so the green cursor stays visible over dark photos and green cards */
        .tc-ring svg { filter: drop-shadow(0 0 1px #fff) drop-shadow(0 0 1px #fff); }
        .tc-dot { box-shadow: 0 0 0 1px #fff; }
        .tc-ring > .tc-body { transition: transform .35s cubic-bezier(.22,1,.36,1), background-color .3s; transform: scale(1); border-radius: 9999px; }
        .tc-ring[data-state="hover"] > .tc-body { transform: scale(1.7); background-color: var(--tc-fill); }
        .tc-ring[data-state="text"] > .tc-body { transform: scale(.45); }
        .tc-ring[data-pressed="true"] > .tc-body { transform: scale(.8); }
        .tc-ring[data-state="hover"][data-pressed="true"] > .tc-body { transform: scale(1.4); }
        .tc-ring .tc-needle, .tc-ring .tc-ticks { transition: opacity .25s; }
        .tc-ring[data-state="hover"] .tc-needle, .tc-ring[data-state="hover"] .tc-ticks { opacity: 0; }
        .tc-ring .tc-peak { opacity: 0; transform: translateY(3px) scale(.6); transform-origin: center; transition: opacity .25s, transform .35s cubic-bezier(.22,1,.36,1); }
        .tc-ring[data-state="hover"] .tc-peak { opacity: 1; transform: none; }
        .tc-dot { transition: opacity .2s, width .2s, height .2s; }
        .tc-dot[data-state="hover"] { opacity: 0 !important; }
      `}</style>

      <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999]">
        {/* click effects layer */}
        <div ref={fxRef} className="absolute inset-0 overflow-hidden" />

        {/* compass ring */}
        <div
          ref={ringRef}
          className="tc-ring absolute left-0 top-0"
          style={{
            width: size,
            height: size,
            marginLeft: -r,
            marginTop: -r,
            opacity: 0,
            willChange: "transform",
            ["--tc-fill" as string]: hexToRgba(color, 0.14),
          }}
        >
          <div className="tc-body h-full w-full">
            <svg viewBox="0 0 40 40" width={size} height={size} fill="none">
              <circle cx="20" cy="20" r="17" stroke={color} strokeWidth="2.6" />
              {/* bezel ticks */}
              <g className="tc-ticks" stroke={color} strokeWidth="2.4" strokeLinecap="round">
                <path d="M20 3.5v2.5M20 34v2.5M3.5 20h2.5M34 20h2.5" />
              </g>
              {/* needle pointing the way you move */}
              <g
                ref={needleRef}
                className="tc-needle"
                style={{ transformOrigin: "20px 20px", transformBox: "view-box" }}
              >
                <path d="M20 6.5l3.6 7.6h-7.2z" fill={accent} />
              </g>
              {/* mountain shown on hover */}
              <g className="tc-peak">
                <path d="M11 26l6.2-9 3.3 4.6 2.2-3 6.3 7.4z" fill={color} />
                <path d="M15.4 19.6l1.8-2.6 1.6 2.2-1.6-.6z" fill="#fff" opacity=".9" />
              </g>
            </svg>
          </div>
        </div>

        {/* centre dot */}
        <div
          ref={dotRef}
          className="tc-dot absolute left-0 top-0 rounded-full"
          style={{
            width: 4,
            height: 4,
            marginLeft: -2,
            marginTop: -2,
            background: color,
            opacity: 0,
            willChange: "transform",
          }}
        />
      </div>
    </>
  );
}

/* ---------- click effect: contour ripples + trail flag ---------- */

function spawnClick(layer: HTMLElement, x: number, y: number, color: string, accent: string) {
  const S = 140; // effect box size
  const wrap = document.createElement("div");
  wrap.style.cssText = `position:absolute;left:${x - S / 2}px;top:${y - S / 2}px;width:${S}px;height:${S}px;`;

  const seed = Math.random() * 1000;
  const rings = [22, 38, 56]
    .map(
      (rad, i) =>
        `<path d="${wobblyRing(70, 70, rad, seed + i * 7)}" fill="none" stroke="${color}" stroke-width="${1.6 - i * 0.3}" stroke-linejoin="round" />`,
    )
    .join("");

  wrap.innerHTML = `
    <svg viewBox="0 0 140 140" width="${S}" height="${S}" style="position:absolute;inset:0;overflow:visible">
      ${rings}
    </svg>
    <svg viewBox="0 0 24 32" width="22" height="30" style="position:absolute;left:${S / 2 - 3}px;top:${S / 2 - 29}px;overflow:visible">
      <ellipse cx="3" cy="30.5" rx="4" ry="1.2" fill="${color}" opacity=".35"/>
      <path d="M3 30V3" stroke="${color}" stroke-width="2" stroke-linecap="round"/>
      <path d="M4 3.5h15l-4 5 4 5H4z" fill="${accent}"/>
    </svg>`;
  layer.appendChild(wrap);

  const paths = wrap.querySelectorAll<SVGPathElement>("svg:first-child path");
  paths.forEach((p, i) => {
    p.style.transformOrigin = "70px 70px";
    p.animate(
      [
        { transform: "scale(.25)", opacity: 0.9 },
        { transform: "scale(1)", opacity: 0 },
      ],
      { duration: 900 + i * 120, delay: i * 90, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" },
    );
  });

  const flag = wrap.querySelector<SVGSVGElement>("svg:last-child")!;
  flag.style.transformOrigin = "3px 30px";
  const flagAnim = flag.animate(
    [
      { transform: "translateY(6px) scale(.2)", opacity: 0 },
      { transform: "translateY(-2px) scale(1.08)", opacity: 1, offset: 0.25 },
      { transform: "translateY(0) scale(1)", opacity: 1, offset: 0.4 },
      { transform: "translateY(0) scale(1)", opacity: 1, offset: 0.75 },
      { transform: "translateY(-6px) scale(.9)", opacity: 0 },
    ],
    { duration: 1100, easing: "ease-out", fill: "both" },
  );
  flagAnim.onfinish = () => wrap.remove();
}

/** A slightly irregular closed loop, like a contour line on a topo map. */
function wobblyRing(cx: number, cy: number, r: number, seed: number) {
  const n = 18;
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const wob = 1 + 0.09 * Math.sin(a * 3 + seed) + 0.05 * Math.sin(a * 5 + seed * 1.7);
    pts.push([cx + Math.cos(a) * r * wob, cy + Math.sin(a) * r * wob]);
  }
  // Smooth closed curve through the points (Catmull-Rom -> Bezier).
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + "Z";
}

function hexToRgba(hex: string, a: number) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) return `rgba(0,0,0,${a})`;
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
