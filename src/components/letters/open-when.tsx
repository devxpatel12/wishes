"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { birthday } from "@/config/birthday";
import { Chapter } from "../shared/chapter";
import { Envelope } from "../shared/envelope";
import { ease, Reveal } from "../shared/reveal";

export function OpenWhen() {
  const [active, setActive] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [read, setRead] = useState<number[]>([]);
  const letter = birthday.openWhen[active];

  function openLetter(i: number) {
    setActive(i);
    setIsOpen(true);
    setRead((r) => (r.includes(i) ? r : [...r, i]));
  }

  return (
    <Chapter
      id="open-when"
      number="Chapter four"
      title="Open when…"
      lede="Letters for the days I can't be right beside you. Come back to them any time."
      className="bg-linear-to-b from-midnight via-[#25173a] to-midnight"
    >
      <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-10 gap-y-14">
        {birthday.openWhen.map((l, i) => (
          <li key={l.label} className="w-64">
            <Reveal delay={(i % 3) * 0.12}>
              <button type="button" onClick={() => openLetter(i)} className="group block w-full rounded-md text-center">
                <span className="block transition-transform duration-700 group-hover:-translate-y-2 group-hover:-rotate-1 group-focus-visible:-translate-y-2">
                  <Envelope className="shadow-2xl shadow-black/40" />
                </span>
                <span className="mt-5 block font-script text-2xl italic">Open when {l.label}</span>
                <span className="mt-1 block text-[10px] tracking-[0.25em] text-blush uppercase">
                  {read.includes(i) ? "Opened" : "Sealed for you"}
                </span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent showCloseButton={false} className="max-h-[90svh] overflow-y-auto bg-transparent p-0 ring-0 sm:max-w-md">
          <motion.article
            key={active}
            initial={{ opacity: 0, rotateX: -55, y: 60 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={{ duration: 0.9, ease }}
            style={{ transformPerspective: 900, transformOrigin: "bottom" }}
            className="paper relative rounded-lg px-7 py-12 sm:px-10"
          >
            <DialogClose aria-label="Close letter" className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-full hover:bg-plum/10">
              <X className="size-4" aria-hidden />
            </DialogClose>
            <DialogTitle className="font-display text-2xl leading-snug">Open when {letter.label}</DialogTitle>
            {letter.message.map((p, i) => (
              <motion.p
                key={p}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.6 + i * 0.6 }}
                className="mt-5 font-script text-2xl leading-relaxed"
              >
                {p}
              </motion.p>
            ))}
            <p className="mt-8 text-right font-script text-xl italic">{birthday.from}</p>
          </motion.article>
        </DialogContent>
      </Dialog>
    </Chapter>
  );
}
