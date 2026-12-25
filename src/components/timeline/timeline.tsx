"use client";

import { useState } from "react";
import { birthday } from "@/config/birthday";
import { Chapter } from "../shared/chapter";
import { Reveal } from "../shared/reveal";
import { DaysTogether } from "./days-together";
import { ScratchCard } from "./scratch-card";

export function Timeline() {
  const [found, setFound] = useState(0);
  const total = birthday.timeline.length;

  return (
    <Chapter id="story" number="Chapter one" title="Our story" lede="I hid our moments. Scratch each card to find them.">
      <DaysTogether />
      <ul className="mx-auto flex max-w-5xl flex-wrap items-start justify-center gap-x-6 gap-y-8">
        {birthday.timeline.map((m, i) => (
          <li key={m.title} className="w-full max-w-xs">
            <Reveal delay={(i % 3) * 0.1}>
              <ScratchCard memory={m} onReveal={() => setFound((n) => n + 1)} />
            </Reveal>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="mt-10 text-center font-script text-xl text-blush italic">
        {found === total ? "You found every moment." : `${found} of ${total} moments found`}
      </p>
    </Chapter>
  );
}
