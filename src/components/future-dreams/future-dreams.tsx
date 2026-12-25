"use client";

import { Compass, Map, MoonStar, type LucideIcon } from "lucide-react";
import { birthday } from "@/config/birthday";
import { Chapter } from "../shared/chapter";
import { Photo } from "../shared/photo";
import { Reveal } from "../shared/reveal";

const { future } = birthday;

const lists: { heading: string; icon: LucideIcon; items: string[] }[] = [
  { heading: "Experiences we'll share", icon: Compass, items: future.experiences },
  { heading: "Little dreams", icon: MoonStar, items: future.dreams },
  { heading: "Future adventures", icon: Map, items: future.adventures },
];

export function FutureDreams() {
  return (
    <Chapter id="future" number="Chapter seven" title="Our future, together" lede={future.intro}>
      <h3 className="sr-only">Places we want to visit</h3>
      <ul className="mx-auto grid max-w-5xl gap-14 md:grid-cols-3 md:gap-8">
        {future.places.map((place, i) => (
          <li key={place.title} className={i === 1 ? "md:mt-20" : undefined}>
            <Reveal delay={i * 0.15}>
              <div className="relative mx-auto aspect-4/5 max-w-sm overflow-hidden rounded-t-full">
                <Photo src={place.image} alt={place.title} sizes="(max-width: 768px) 90vw, 330px" />
              </div>
              <h4 className="mt-6 text-center font-display text-2xl">{place.title}</h4>
              <p className="mx-auto mt-2 max-w-xs text-center font-script text-xl text-cream/75 italic">{place.note}</p>
            </Reveal>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-28 grid max-w-5xl gap-14 md:grid-cols-3 md:gap-8">
        {lists.map(({ heading, icon: Icon, items }, i) => (
          <Reveal key={heading} delay={i * 0.12} className="border-t border-blush/25 pt-7">
            <Icon aria-hidden className="size-6 text-blush" strokeWidth={1.25} />
            <h3 className="mt-4 font-display text-2xl">{heading}</h3>
            <ul className="mt-5 space-y-3 text-cream/75">
              {items.map((item) => (
                <li key={item} className="leading-relaxed">{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <div className="mx-auto mt-32 max-w-3xl text-center">
        <h3 className="text-xs tracking-[0.35em] text-blush uppercase">My promises to you</h3>
        {future.promises.map((promise) => (
          <Reveal key={promise}>
            <p className="mt-10 font-script text-3xl leading-snug text-balance italic sm:text-4xl">{promise}</p>
          </Reveal>
        ))}
      </div>
    </Chapter>
  );
}
