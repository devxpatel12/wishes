"use client";

import { motion, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { birthday } from "@/config/birthday";
import { cn } from "@/lib/utils";
import { Chapter } from "../shared/chapter";
import { Lightbox } from "../shared/lightbox";
import { Photo } from "../shared/photo";
import { Reveal } from "../shared/reveal";

const withPhotos = birthday.timeline.filter((m) => m.image);
const photos = withPhotos.map((m) => ({ image: m.image, alt: m.imageAlt ?? m.title, caption: m.title, date: m.date }));

export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Chapter id="story" number="Chapter one" title="Our story" lede="The moments that quietly became everything.">
      <ol ref={ref} className="relative mx-auto max-w-5xl">
        <span aria-hidden className="absolute top-0 bottom-0 left-2 w-px bg-cream/10 md:left-1/2" />
        <motion.span
          aria-hidden
          style={{ scaleY: scrollYProgress }}
          className="absolute top-0 bottom-0 left-2 w-px origin-top bg-blush md:left-1/2"
        />
        {birthday.timeline.map((m, i) => {
          const flip = i % 2 === 1;
          return (
            <li key={m.title} className="relative grid gap-8 pb-24 pl-10 last:pb-0 md:grid-cols-2 md:items-center md:gap-24 md:pl-0">
              <motion.span
                aria-hidden
                initial={{ scale: 0.5, backgroundColor: "#160f25" }}
                whileInView={{ scale: 1, backgroundColor: "#e7a1c4" }}
                viewport={{ margin: "0px 0px -35% 0px" }}
                className="absolute top-1 left-2 size-3 -translate-x-1/2 rounded-full border border-blush shadow-[0_0_14px_3px_rgb(231_161_196/0.4)] md:top-1/2 md:left-1/2"
              />
              <Reveal className={cn(flip ? "md:order-2" : "md:text-right")}>
                <p className="text-xs tracking-[0.25em] text-blush uppercase">{m.date}</p>
                <h3 className="mt-3 font-display text-3xl sm:text-4xl">{m.title}</h3>
                <p className={cn("mt-4 max-w-sm font-script text-2xl leading-relaxed text-cream/80 italic", !flip && "md:ml-auto")}>
                  {m.description}
                </p>
              </Reveal>
              {m.image && (
                <Reveal delay={0.15} className={cn(flip && "md:order-1 md:flex md:justify-end")}>
                  <button
                    type="button"
                    onClick={() => setOpen(withPhotos.indexOf(m))}
                    aria-label={`View photo: ${m.title}`}
                    className={cn(
                      "group relative block aspect-4/5 w-full max-w-xs overflow-hidden rounded-t-full rounded-b-lg border border-cream/15",
                      flip && "md:w-80",
                    )}
                  >
                    <Photo
                      src={m.image}
                      alt={m.imageAlt ?? m.title}
                      sizes="320px"
                      className="transition-transform duration-1000 group-hover:scale-105"
                    />
                  </button>
                </Reveal>
              )}
            </li>
          );
        })}
      </ol>
      <Lightbox items={photos} index={open} onIndexChange={setOpen} />
    </Chapter>
  );
}
