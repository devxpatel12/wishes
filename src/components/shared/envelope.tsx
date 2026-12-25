"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A paper envelope. When `open`, the flap lifts and `letter` slides up out of it.
 * Purely decorative: wrap it in a button.
 */
export function Envelope({ open = false, letter, className }: { open?: boolean; letter?: boolean; className?: string }) {
  return (
    <span aria-hidden className={cn("relative block aspect-3/2 w-full [perspective:900px]", className)}>
      {/* back */}
      <span className="absolute inset-0 rounded-md bg-[#8d4a70]" />
      {letter && (
        <motion.span
          className="paper absolute z-1 inset-x-[7%] top-[8%] block h-[84%] rounded-sm p-[7%] shadow-lg"
          initial={false}
          animate={{ y: open ? "-62%" : "0%" }}
          transition={{ duration: 1.1, delay: open ? 0.6 : 0, ease: [0.22, 1, 0.36, 1] }}
        >
          {[80, 100, 92, 60].map((w) => (
            <span key={w} className="mb-[6%] block h-px bg-ink/20" style={{ width: `${w}%` }} />
          ))}
        </motion.span>
      )}
      {/* front pocket */}
      <span className="absolute inset-0 z-2 rounded-md bg-[#c27a9f] [clip-path:polygon(0_0,50%_55%,100%_0,100%_100%,0_100%)]" />
      <span className="absolute inset-0 z-2 rounded-md bg-[#d08bb0] [clip-path:polygon(0_100%,50%_45%,100%_100%)]" />
      {/* flap */}
      <motion.span
        className="absolute inset-x-0 top-0 block h-[58%] origin-top bg-[#e7a1c4] drop-shadow-md [clip-path:polygon(0_0,100%_0,50%_100%)]"
        initial={false}
        animate={{ rotateX: open ? 180 : 0, zIndex: open ? 0 : 3 }}
        transition={{ duration: 0.7, zIndex: { delay: 0.3 } }}
      />
      {/* wax seal */}
      <motion.span
        className="absolute top-[58%] left-1/2 z-10 -mt-5 -ml-5 flex size-10 items-center justify-center rounded-full bg-[#7d2a4f] shadow-md"
        initial={false}
        animate={{ opacity: open ? 0 : 1, scale: open ? 0.4 : 1 }}
      >
        <Heart className="size-4 fill-[#f9e8ef] text-[#f9e8ef]" />
      </motion.span>
    </span>
  );
}
