"use client";

import { useState } from "react";
import { birthday } from "@/config/birthday";
import { Chapter } from "../shared/chapter";
import { Lightbox } from "../shared/lightbox";
import { Photo } from "../shared/photo";
import { Reveal } from "../shared/reveal";

const aspect = { portrait: "aspect-4/5", square: "aspect-square", landscape: "aspect-4/3" };
const tilt = ["-rotate-2", "rotate-1", "rotate-2", "-rotate-1", "rotate-1", "-rotate-2"];

export function Memories() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Chapter id="memories" number="Chapter four" title="Our memories" lede="Small squares of time I would live all over again.">
      <ul className="mx-auto max-w-5xl columns-2 gap-4 sm:gap-8 lg:columns-3">
        {birthday.memories.map((m, i) => (
          <li key={m.image} className="mb-6 break-inside-avoid sm:mb-10">
            <Reveal delay={(i % 3) * 0.1}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`View photo: ${m.caption ?? m.alt}`}
                className={`paper group relative block w-full p-2 pb-3 shadow-2xl shadow-black/40 transition-transform duration-700 hover:z-10 hover:scale-[1.03] hover:rotate-0 focus-visible:rotate-0 sm:p-3 sm:pb-4 ${tilt[i % tilt.length]}`}
              >
                <span aria-hidden className="absolute -top-2 left-1/2 z-10 h-5 w-16 -translate-x-1/2 -rotate-3 bg-[#e7a1c4]/60" />
                <span className={`relative block overflow-hidden ${aspect[m.shape]}`}>
                  <Photo
                    src={m.image}
                    alt={m.alt}
                    sizes="(max-width: 1024px) 50vw, 340px"
                    className="transition-transform duration-1000 group-hover:scale-105"
                  />
                </span>
                <span className="mt-3 block font-script text-lg leading-tight italic sm:text-2xl">{m.caption}</span>
                {m.date && <span className="mt-1 block text-[10px] tracking-[0.2em] uppercase opacity-70">{m.date}</span>}
              </button>
            </Reveal>
          </li>
        ))}
      </ul>
      <Lightbox items={birthday.memories} index={open} onIndexChange={setOpen} />
    </Chapter>
  );
}
