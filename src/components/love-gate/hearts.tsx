"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { seeded } from "@/lib/random";

/** A one-off burst of hearts from the middle of the screen, or a shower from the top. */
export function Hearts({ count, rain = false }: { count: number; rain?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const reach = 110 + seeded(i) * 160;
        const size = 14 + seeded(i + 7) * 22;
        return (
          <motion.span
            key={i}
            className="absolute block"
            style={{ left: rain ? `${seeded(i + 3) * 95}%` : "50%", top: rain ? "-8%" : "50%" }}
            initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
            animate={
              rain
                ? { y: "115vh", opacity: [1, 1, 0], scale: 1, rotate: seeded(i + 9) * 120 - 60 }
                : { x: Math.cos(angle) * reach, y: Math.sin(angle) * reach, opacity: 0, scale: 1.2 }
            }
            transition={rain ? { duration: 3 + seeded(i + 1) * 2, delay: seeded(i + 2) * 2.5, ease: "linear" } : { duration: 1.1, ease: "easeOut" }}
          >
            <Heart className="fill-blush text-blush" style={{ width: size, height: size }} />
          </motion.span>
        );
      })}
    </div>
  );
}
