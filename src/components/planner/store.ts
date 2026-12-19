"use client";

// The visitor's custom trip: places they've added from any category, kept in localStorage so the
// list survives page changes and reloads. Read with usePlanner(); the contact form sends it as a
// quote request.

import { useSyncExternalStore } from "react";

export interface PlannedPlace {
  id: string;
  name: string;
  category: string; // category id
}

const KEY = "kh-trip-plan";
const MAX = 30;
const listeners = new Set<() => void>();
let cache: PlannedPlace[] | null = null;
const EMPTY: PlannedPlace[] = [];

function read(): PlannedPlace[] {
  if (cache) return cache;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(raw)
      ? raw
          .filter((p) => p && typeof p.id === "string" && typeof p.name === "string")
          .slice(0, MAX)
          .map((p) => ({ id: p.id, name: String(p.name).slice(0, 120), category: String(p.category ?? "") }))
      : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: PlannedPlace[]) {
  cache = next.slice(0, MAX);
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    // storage full or blocked: keep the in-memory copy for this visit
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      l();
    }
  };
  window.addEventListener("storage", onStorage); // keep other tabs in sync
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

export const planner = {
  add: (p: PlannedPlace) => !read().some((x) => x.id === p.id) && write([...read(), p]),
  remove: (id: string) => write(read().filter((x) => x.id !== id)),
  toggle: (p: PlannedPlace) => (read().some((x) => x.id === p.id) ? planner.remove(p.id) : planner.add(p)),
  clear: () => write([]),
};

/** Places in the visitor's trip. Empty on the server and on the first render, then the saved list. */
export function usePlanner(): PlannedPlace[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
