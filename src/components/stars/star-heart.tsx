"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, Star } from "lucide-react";
import { useState } from "react";
import { birthday } from "@/config/birthday";
import { cn } from "@/lib/utils";
import { Chapter } from "../shared/chapter";

const { stars, starsComplete } = birthday;

// Points spaced around a heart curve, in a 0–100 box.
const points = stars.map((_, i) => {
  const t = (i / stars.length) * Math.PI * 2;
  const x = 16 * Math.sin(t) ** 3;
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return { x: Number((50 + x * 2.7).toFixed(2)), y: Number((45 - y * 2.7).toFixed(2)) };
});

export function StarHeart() {
  const [found, setFound] = useState<number[]>([]);
  const [current, setCurrent] = useState<number | null>(null);
  const done = found.length === stars.length;

  function pick(i: number) {
    setCurrent(i);
    setFound((f) => (f.includes(i) ? f : [...f, i]));
  }

  return (
    <Chapter id="stars" number="Chapter two" title="Things I noticed" lede="You thought I wasn't paying attention. Tap every star.">
      <div className="relative mx-auto aspect-square w-full max-w-md">
        <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible text-blush">
          {points.map((p, i) => {
            const next = (i + 1) % points.length;
            return (
              found.includes(i) &&
              found.includes(next) && (
                <motion.line
                  key={i}
                  x1={p.x}
                  y1={p.y}
                  x2={points[next].x}
                  y2={points[next].y}
                  stroke="currentColor"
                  strokeWidth={0.5}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8 }}
                />
              )
            );
          })}
        </svg>
        {points.map((p, i) => (
          <button
            key={i}
            type="button"
            onClick={() => pick(i)}
            aria-label={`Star ${i + 1}${found.includes(i) ? ", opened" : ""}`}
            className="absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            <Star
              aria-hidden
              className={cn(
                "size-6 text-blush transition-transform duration-500",
                found.includes(i) ? "scale-110 fill-blush" : "animate-pulse fill-spark/30",
              )}
              strokeWidth={1.25}
            />
          </button>
        ))}
        <AnimatePresence>
          {done && (
            <motion.div
              aria-hidden
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: [0.3, 1.15, 1] }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <Heart className="size-24 fill-rose text-rose drop-shadow-[0_0_30px_var(--color-rose)]" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div aria-live="polite" className="mx-auto mt-8 min-h-36 max-w-lg text-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={current ?? "start"}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="font-script text-3xl leading-snug text-balance italic"
          >
            {current === null ? "Start anywhere." : stars[current]}
          </motion.p>
        </AnimatePresence>
        <p className="mt-4 text-sm text-blush">{done ? starsComplete : `${found.length} of ${stars.length} stars`}</p>
      </div>
    </Chapter>
  );
}
