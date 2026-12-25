"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { birthday } from "@/config/birthday";
import { ease } from "../shared/reveal";
import { Starfield } from "../shared/starfield";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.4, delay, ease },
});

export function Intro({ onEnter }: { onEnter: () => void }) {
  const { name, intro } = birthday;
  return (
    <motion.main
      exit={{ opacity: 0, scale: 1.06, filter: "blur(10px)" }}
      transition={{ duration: 1.1, ease }}
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 py-16 text-center"
      style={{ background: "radial-gradient(100% 70% at 50% 110%, #4b284f 0%, transparent 70%), #160f25" }}
    >
      <Starfield count={90} motes={14} />

      <div className="relative max-w-3xl">
        <motion.p {...rise(0.2)} className="text-[11px] tracking-[0.35em] text-blush uppercase">
          {intro.eyebrow}
        </motion.p>
        <motion.p {...rise(0.6)} className="glow-text mt-8 font-script text-7xl italic sm:text-9xl">
          {name}
        </motion.p>
        <motion.h1 {...rise(1.3)} className="mt-8 font-display text-3xl leading-tight text-balance sm:text-5xl">
          {intro.headline}
        </motion.h1>
        <motion.p {...rise(2)} className="mt-6 text-pretty text-cream/75">
          {intro.supporting}
        </motion.p>
        <motion.div {...rise(2.6)} className="mt-12">
          <button
            type="button"
            onClick={onEnter}
            className="group inline-flex min-h-14 items-center gap-3 rounded-full border border-blush/60 bg-plum/50 px-7 text-sm tracking-wide shadow-[0_0_40px_-8px_rgb(231_161_196/0.6)] transition-all duration-500 hover:bg-cream hover:text-ink"
          >
            {intro.button}
            <Heart aria-hidden className="size-4 fill-rose text-rose transition-transform duration-500 group-hover:scale-125" />
          </button>
        </motion.div>
      </div>
    </motion.main>
  );
}
