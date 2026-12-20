"use client";

import { useSyncExternalStore } from "react";
import { todayInSriLanka } from "@/data/seasons";

const noop = () => () => {};
const thisYear = () => todayInSriLanka().slice(0, 4);
// Pages are prerendered, so the server shows the year of the last build (set in next.config.ts)
// and the browser swaps in the current year. No need to change it each January.
const buildYear = () => process.env.NEXT_PUBLIC_BUILD_YEAR ?? "";

export function CurrentYear() {
  return <>{useSyncExternalStore(noop, thisYear, buildYear)}</>;
}
