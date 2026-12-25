"use client";

import { motion } from "framer-motion";
import { birthday } from "@/config/birthday";

export function Cake() {
  const count = Math.min(Math.max(birthday.finale.candles, 1), 9);
  return (
    <div aria-label={`A birthday cake with ${count} glowing candles`} role="img" className="mx-auto w-72">
      <div className="flex h-24 items-end justify-center gap-5">
        {Array.from({ length: count }, (_, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + i * 0.15 }}
            className="relative block h-12 w-1.5 rounded-sm bg-[repeating-linear-gradient(45deg,#f9e8ef_0_4px,#a75c83_4px_8px)]"
          >
            <span className="absolute -top-7 left-1/2 -ml-2 block h-6 w-4">
              <span
                className="block size-full origin-bottom animate-flame rounded-[50%_50%_50%_50%/65%_65%_35%_35%] bg-[radial-gradient(circle_at_50%_70%,#fff_0_15%,#ffd98a_45%,#f08a5d_80%)] shadow-[0_0_22px_8px_rgb(255_200_120/0.45)]"
                style={{ animationDelay: `${-i * 0.37}s` }}
              />
            </span>
          </motion.span>
        ))}
      </div>
      <div className="relative mx-auto h-20 w-56 rounded-t-2xl bg-linear-to-b from-cream to-blush">
        <div className="absolute inset-x-0 top-0 flex overflow-hidden rounded-t-2xl">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className="flex-1 rounded-b-full bg-cream" style={{ height: i % 2 ? 30 : 20 }} />
          ))}
        </div>
      </div>
      <div className="relative h-24 rounded-t-xl bg-linear-to-b from-blush to-rose">
        <span className="absolute inset-x-0 top-1/2 h-1.5 bg-cream/60" />
      </div>
      <div className="-mx-3 h-3 rounded-full bg-cream/80 shadow-[0_20px_50px_rgb(231_161_196/0.35)]" />
    </div>
  );
}
