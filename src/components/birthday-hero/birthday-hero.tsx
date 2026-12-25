"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";
import { birthday } from "@/config/birthday";
import { ease } from "../shared/reveal";
import { Starfield } from "../shared/starfield";

const dateLabel = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "UTC" }).format(
  new Date(`${birthday.date}T00:00:00Z`),
);

export function BirthdayHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="welcome"
      ref={ref}
      tabIndex={-1}
      aria-label="Happy birthday"
      className="relative flex min-h-svh items-center justify-center overflow-hidden px-6 text-center outline-none"
      style={{
        background:
          "radial-gradient(60% 45% at 50% 45%, rgb(167 92 131 / 0.45), transparent 70%), linear-gradient(#160f25 0%, #2b1840 55%, #160f25 100%)",
      }}
    >
      <Starfield count={50} motes={12} />

      {/* Two orbits: her, at the centre of the universe */}
      <div aria-hidden className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        {[520, 820].map((size, i) => (
          <motion.div
            key={size}
            className="absolute rounded-full border border-blush/15"
            style={{ width: size, height: size, left: -size / 2, top: -size / 2 }}
            animate={{ rotate: i ? -360 : 360 }}
            transition={{ duration: 70 + i * 40, repeat: Infinity, ease: "linear" }}
          >
            <span className="absolute -top-1 left-1/2 size-2 rounded-full bg-cream shadow-[0_0_16px_5px_rgb(231_161_196/0.6)]" />
          </motion.div>
        ))}
      </div>

      <motion.div style={{ y, opacity }} className="relative">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.6em" }}
          animate={{ opacity: 1, letterSpacing: "0.35em" }}
          transition={{ duration: 2, delay: 0.4, ease }}
          className="text-[11px] text-blush uppercase"
        >
          {dateLabel}
        </motion.p>
        <h1 className="mt-8">
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.7, ease }}
            className="block font-display text-4xl sm:text-6xl"
          >
            {birthday.welcome.greeting}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, scale: 0.92, filter: "blur(14px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 2, delay: 1.2, ease }}
            className="glow-text block py-3 font-script text-[clamp(5rem,26vw,15rem)] leading-none italic"
          >
            {birthday.name}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 2 }}
            className="block font-script text-3xl text-blush italic sm:text-4xl"
          >
            {birthday.nickname}
          </motion.span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 2.4, ease }}
          className="mx-auto mt-10 max-w-md leading-relaxed text-pretty text-cream/80"
        >
          {birthday.welcome.message}
        </motion.p>
      </motion.div>

      <a
        href="#story"
        aria-label="Continue to our story"
        className="absolute bottom-20 left-1/2 -translate-x-1/2 rounded-full p-3 text-blush lg:bottom-8"
      >
        <motion.span className="block" animate={{ y: [0, 8, 0] }} transition={{ duration: 2.4, repeat: Infinity }}>
          <ChevronDown aria-hidden strokeWidth={1.25} />
        </motion.span>
      </a>
    </section>
  );
}
