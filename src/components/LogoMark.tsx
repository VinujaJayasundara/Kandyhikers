"use client";

import { useSyncExternalStore } from "react";
import { todayInSriLanka } from "@/data/seasons";

/**
 * Christmas version of the logo: shown from FESTIVE_START to FESTIVE_END (inclusive, Sri Lanka
 * time, every year), then the normal logo comes back by itself. Change the dates here.
 */
const FESTIVE_START = "12-01"; // MM-DD
const FESTIVE_END = "01-01";

function isFestive() {
  const mmdd = todayInSriLanka().slice(5); // "2026-12-20" → "12-20"
  return mmdd >= FESTIVE_START || mmdd <= FESTIVE_END;
}
const noop = () => () => {};

/**
 * Brand mark in Sri Lanka's flag colours: red sky, yellow sun, a black peak with a snow cap,
 * the green hill country in front and a yellow trail. Keep in sync with src/app/icon.svg
 * (the browser-tab version; raster icons come from `npm run icons`).
 * Around Christmas it adds falling snow and a small tree with a star.
 */
export function LogoMark({ className = "h-10 w-10", trail = true }: { className?: string; trail?: boolean }) {
  // The date is read in the browser (pages are prerendered); the server always renders the normal logo.
  const festive = useSyncExternalStore(noop, isFestive, () => false);
  return (
    // Rounded with CSS (not an SVG clipPath) so several logos on one page don't share an id.
    <svg viewBox="0 0 64 64" className={`overflow-hidden rounded-full ${className}`} aria-hidden>
      <rect width="64" height="64" fill="#b3261e" />
      <circle cx="44" cy="20" r="8" fill="#f4b400" />
      {festive && (
        <g fill="#fff">
          {/* Falling snow */}
          <circle cx="10" cy="12" r="1.3" />
          <circle cx="20" cy="7" r="1" />
          <circle cx="31" cy="12" r="1.2" />
          <circle cx="56" cy="9" r="1" />
          <circle cx="58" cy="31" r="1.2" />
          <circle cx="7" cy="27" r="1" />
          <circle cx="33" cy="25" r="0.9" />
        </g>
      )}
      {/* Peak with snow cap */}
      <path d="M0 52 L22 20 L34 36 L42 27 L64 52Z" fill="#141414" />
      <path
        d={festive ? "M22 20 L29 30 L25 28.5 L22 31.5 L19 28.5 L15.5 30Z" : "M22 20 L27 27 L23.8 26 L21.5 28.5 L19 26 L17.6 27Z"}
        fill="#f6ead2"
      />
      {/* Green hill country */}
      <path d="M-2 60 L18 45 L30 52 L46 40 L66 60 V66 H-2Z" fill="#1e7a46" />
      {festive && (
        <g>
          {/* Christmas tree with a star */}
          <rect x="52.6" y="45" width="2.8" height="3.5" fill="#5b3a1e" />
          <path d="M54 31 L60 45.5 H48Z" fill="#0f4d2b" />
          <circle cx="51.8" cy="42.5" r="1" fill="#f4b400" />
          <circle cx="56.4" cy="40" r="0.9" fill="#fff" />
          <circle cx="53.6" cy="37" r="0.9" fill="#f4b400" />
          <path d="M54 26.6 l1.1 2.3 2.5.3-1.8 1.7.5 2.5-2.3-1.2-2.3 1.2.5-2.5-1.8-1.7 2.5-.3Z" fill="#f4b400" />
        </g>
      )}
      {trail && (
        <path
          d="M28 63 L36 57 L31 53 L37 49"
          fill="none"
          stroke="#f4b400"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="0.1 3.3"
        />
      )}
    </svg>
  );
}
