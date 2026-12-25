"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { birthday } from "@/config/birthday";
import { Chapter } from "../shared/chapter";
import { ease } from "../shared/reveal";

const face = "absolute inset-0 flex flex-col rounded-2xl p-5 text-left [backface-visibility:hidden] sm:p-6";

export function LoveReasons() {
  const [opened, setOpened] = useState<number[]>([]);
  const [showing, setShowing] = useState<number[]>([]);
  const total = birthday.reasons.length;

  function toggle(i: number) {
    setShowing((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
    setOpened((o) => (o.includes(i) ? o : [...o, i]));
  }

  return (
    <Chapter
      id="reasons"
      number="Chapter two"
      title={<>Reasons I love&nbsp;you</>}
      lede="Turn each card over. There are far more than these."
      className="bg-linear-to-b from-midnight via-[#2a1838] to-midnight"
    >
      <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-4 min-[440px]:grid-cols-2 lg:grid-cols-4">
        {birthday.reasons.map((reason, i) => {
          const flipped = showing.includes(i);
          return (
            <motion.li
              key={reason.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: (i % 4) * 0.12, ease }}
              className="h-64 [perspective:1000px] sm:h-72"
            >
              <button type="button" onClick={() => toggle(i)} aria-pressed={flipped} className="group relative size-full rounded-2xl">
                <motion.span
                  className="relative block size-full [transform-style:preserve-3d]"
                  initial={false}
                  animate={{ rotateY: flipped ? 180 : 0 }}
                  transition={{ duration: 0.8, ease }}
                >
                  <span
                    aria-hidden={flipped}
                    className={`${face} justify-between border border-blush/20 bg-plum/40 transition-colors group-hover:border-blush/60`}
                  >
                    <span className="font-script text-2xl text-blush italic">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-2xl leading-tight">{reason.title}</span>
                    <Plus aria-hidden className="size-5 self-end text-blush transition-transform duration-500 group-hover:rotate-90" strokeWidth={1.25} />
                  </span>
                  <span aria-hidden={!flipped} className={`${face} paper [transform:rotateY(180deg)] justify-center`}>
                    <span className="font-script text-[1.4rem] leading-snug italic">{reason.detail}</span>
                  </span>
                </motion.span>
              </button>
            </motion.li>
          );
        })}
      </ul>
      <p aria-live="polite" className="mt-10 text-center font-script text-xl text-blush italic">
        {opened.length === total ? "…and I could keep going forever." : `${opened.length} of ${total} discovered`}
      </p>
    </Chapter>
  );
}
