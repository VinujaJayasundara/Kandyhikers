"use client";

/**
 * ScrollReveal: cards slide up and fade in as they scroll into view.
 *
 * Same motion as React Bits' "Animated Content" (distance 100px, 0.8s, power3.out,
 * triggers when the element's top reaches 90% of the viewport, plays once), but written
 * without GSAP so no extra JavaScript is shipped to phones.
 *
 * Mark elements in any (server) component with data attributes, so no wrappers are needed:
 *   data-reveal              slide up + fade
 *   data-reveal="pop"        slide up + fade + grow from 90%
 *   data-reveal="zoom"       a bigger pop: grows from 60% with a slight bounce (feature photos)
 *   data-reveal="slow"       a slow fade in, settling from a slight zoom (photos inside cards)
 *   data-reveal-children     apply to every direct child (cards in a grid). Children that
 *                            come into view together are staggered by 0.1s.
 *                            Takes the same values: data-reveal-children="pop"
 *
 * It uses the Web Animations API, which never touches the elements' attributes (so no
 * hydration mismatches), and leaves elements untouched once the animation ends.
 * Elements already on screen when the page loads are not animated, and nothing moves
 * with reduced motion turned on.
 */

import { useEffect } from "react";

const DISTANCE = 100; // px
const DURATION = 800; // ms
const STAGGER = 100; // ms between cards that enter together
const MAX_STAGGER = 5;
const EASE = "cubic-bezier(0.215, 0.61, 0.355, 1)"; // power3.out

type Kind = "" | "pop" | "zoom" | "slow";

const ZOOM_DURATION = 1100; // ms
const ZOOM_EASE = "cubic-bezier(0.34, 1.4, 0.64, 1)"; // overshoots a little, then settles

const handled = new WeakSet<Element>();

const SLOW_DURATION = 1800; // ms
const SLOW_EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

const fromFrame = (kind: Kind): Keyframe =>
  kind === "slow"
    ? { opacity: 0, transform: "scale(1.03)" }
    : { opacity: 0, transform: `translateY(${DISTANCE}px)${kind === "pop" ? " scale(0.9)" : kind === "zoom" ? " scale(0.6)" : ""}` };

function targets(): [HTMLElement, Kind][] {
  const out: [HTMLElement, Kind][] = [];
  for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
    out.push([el, (el.dataset.reveal as Kind) ?? ""]);
  }
  for (const parent of document.querySelectorAll<HTMLElement>("[data-reveal-children]")) {
    const kind = (parent.dataset.revealChildren as Kind) ?? "";
    for (const child of parent.children) out.push([child as HTMLElement, kind]);
  }
  return out;
}

export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof Element.prototype.animate !== "function") return;

    const holds = new Map<Element, { hold: Animation; kind: Kind }>();

    const io = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((e) => e.isIntersecting && holds.has(e.target))
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        // Stagger cards that share a parent and enter in the same frame.
        const perParent = new Map<Element | null, number>();
        for (const el of entering) {
          const { hold, kind } = holds.get(el)!;
          holds.delete(el);
          io.unobserve(el);
          const n = perParent.get(el.parentElement) ?? 0;
          perParent.set(el.parentElement, n + 1);
          el.animate([fromFrame(kind), { opacity: 1, transform: "none" }], {
            duration: kind === "zoom" ? ZOOM_DURATION : kind === "slow" ? SLOW_DURATION : DURATION,
            delay: Math.min(n, MAX_STAGGER) * STAGGER,
            easing: kind === "zoom" ? ZOOM_EASE : kind === "slow" ? SLOW_EASE : EASE,
            fill: "backwards",
          });
          hold.cancel();
        }
      },
      // "top 90%": fire once the element's top passes 90% of the viewport height. Held elements
      // sit DISTANCE px lower than their real position, so the line is moved down to match.
      { rootMargin: `0px 0px ${Math.round(DISTANCE - window.innerHeight * 0.1)}px 0px`, threshold: 0 },
    );

    const scan = () => {
      const vh = window.innerHeight;
      // Forget elements removed by client-side navigation.
      for (const el of holds.keys()) if (!el.isConnected) {
        holds.delete(el);
        io.unobserve(el);
      }
      for (const [el, kind] of targets()) {
        if (handled.has(el)) continue;
        handled.add(el);
        const r = el.getBoundingClientRect();
        if (!r.width || r.top < vh * 0.9) continue; // hidden, or already in view / above
        // Hold it in the start pose until it scrolls into view.
        const hold = el.animate([fromFrame(kind)], { duration: 1, fill: "forwards" });
        holds.set(el, { hold, kind });
        io.observe(el);
      }
    };

    let raf = 0;
    const mo = new MutationObserver(() => {
      if (!raf) raf = requestAnimationFrame(() => ((raf = 0), scan()));
    });
    scan();
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
      // Never leave anything invisible; let the next scan pick it up again.
      for (const [el, { hold }] of holds) {
        hold.cancel();
        handled.delete(el);
      }
    };
  }, []);

  return null;
}
