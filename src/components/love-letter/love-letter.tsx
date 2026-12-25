"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { birthday } from "@/config/birthday";
import { Chapter } from "../shared/chapter";
import { Envelope } from "../shared/envelope";
import { ease } from "../shared/reveal";
import { HoldToOpen } from "./hold-to-open";

type Stage = "sealed" | "opening" | "reading";

export function LoveLetter() {
  const [stage, setStage] = useState<Stage>("sealed");
  const reduced = useReducedMotion();
  const paper = useRef<HTMLElement>(null);
  const { letter } = birthday;

  useEffect(() => {
    if (stage !== "opening") return;
    const timer = setTimeout(() => setStage("reading"), reduced ? 0 : 2000);
    return () => clearTimeout(timer);
  }, [stage, reduced]);

  // Word-by-word ink: each word starts slightly after the one before.
  const paragraphs = [letter.salutation, ...letter.paragraphs];
  const offsets = paragraphs.map((_, i) => paragraphs.slice(0, i).join(" ").split(" ").length);

  return (
    <Chapter
      id="letter"
      number="Chapter four"
      title="A letter from my heart"
      className="bg-[radial-gradient(70%_50%_at_50%_55%,var(--color-plum),transparent)]"
    >
      <AnimatePresence mode="wait" initial={false}>
        {stage !== "reading" ? (
          <motion.div key="envelope" exit={{ opacity: 0, y: 40 }} transition={{ duration: 0.6 }} className="mx-auto max-w-md pt-20 text-center">
            <Envelope open={stage === "opening"} letter className="shadow-[0_30px_80px_-20px_rgb(231_161_196/0.45)]" />
            {stage === "sealed" ? (
              <>
                <HoldToOpen onComplete={() => setStage("opening")} />
                <p className="mt-4 font-script text-2xl text-blush italic">Hold my heart to open it</p>
              </>
            ) : (
              <p className="mt-10 font-script text-2xl text-blush italic">Just a moment…</p>
            )}
          </motion.div>
        ) : (
          <motion.article
            key="paper"
            ref={paper}
            tabIndex={-1}
            initial={{ opacity: 0, y: 80, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, ease }}
            onAnimationComplete={() => paper.current?.focus({ preventScroll: true })}
            className="paper mx-auto max-w-2xl rounded-lg px-7 py-14 shadow-2xl shadow-black/50 outline-none sm:px-16 sm:py-20"
          >
            {paragraphs.map((text, p) => (
              <p key={text} className={p === 0 ? "font-script text-4xl italic" : "mt-7 font-script text-2xl leading-relaxed sm:text-[1.7rem]"}>
                <span className="sr-only">{text}</span>
                <span aria-hidden>
                  {text.split(" ").map((word, w) => (
                    <motion.span
                      key={w}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.6 + (offsets[p] + w) * 0.07 }}
                    >
                      {word}{" "}
                    </motion.span>
                  ))}
                </span>
              </p>
            ))}
            <p className="mt-10 text-right font-script text-3xl italic">{letter.signature}</p>
            <button
              type="button"
              onClick={() => setStage("sealed")}
              className="mt-10 text-xs tracking-[0.25em] text-ink/70 uppercase underline underline-offset-8"
            >
              Fold it back up
            </button>
          </motion.article>
        )}
      </AnimatePresence>
    </Chapter>
  );
}
