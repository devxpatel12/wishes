"use client";

import { useSyncExternalStore } from "react";
import { birthday } from "@/config/birthday";
import { Reveal } from "../shared/reveal";

const never = () => () => {};

// Read only in the browser, so the number is never frozen at build time.
function daysSince() {
  const [y, m, d] = birthday.since.split("-").map(Number);
  const now = new Date();
  return Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(y, m - 1, d)) / 86_400_000);
}

export function DaysTogether() {
  const days = useSyncExternalStore(never, daysSince, () => null);
  if (!birthday.since || days === null || !(days > 0)) return null;
  return (
    <Reveal className="mx-auto mb-14 text-center">
      <p className="glow-text font-display text-7xl sm:text-8xl">{days.toLocaleString("en-GB")}</p>
      <p className="mt-3 font-script text-2xl text-blush italic">days of choosing you, and counting</p>
    </Reveal>
  );
}
