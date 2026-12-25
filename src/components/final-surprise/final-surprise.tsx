"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { birthday } from "@/config/birthday";
import { ease, Reveal } from "../shared/reveal";
import { Starfield } from "../shared/starfield";
import { Cake } from "./cake";
import { MessageBox } from "../shared/message-box";
import { Confetti } from "./confetti";
import { VoiceNote } from "./voice-note";

function GiftBox({ onOpen }: { onOpen: () => void }) {
  return (
    <button type="button" onClick={onOpen} aria-label="Open your gift" className="group relative mx-auto block h-52 w-48 rounded-lg">
      <span aria-hidden className="absolute inset-0 rounded-full bg-blush/25 blur-3xl" />
      <motion.span
        aria-hidden
        className="relative block size-full"
        animate={{ rotate: [0, -3, 3, -2, 2, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 2.2 }}
      >
        {/* bow */}
        <span className="absolute top-2 left-1/2 h-12 w-14 -translate-x-full rotate-12 rounded-[50%_50%_10%_50%] border-8 border-[#e9c78b]" />
        <span className="absolute top-2 left-1/2 h-12 w-14 -rotate-12 rounded-[50%_50%_50%_10%] border-8 border-[#e9c78b]" />
        {/* lid */}
        <span className="absolute inset-x-0 top-12 z-10 h-11 rounded-md bg-linear-to-b from-[#e7a1c4] to-[#c9789f] shadow-lg transition-transform duration-500 group-hover:-translate-y-2" />
        {/* body */}
        <span className="absolute inset-x-3 top-[5.5rem] bottom-0 rounded-b-md bg-linear-to-b from-[#a75c83] to-[#6d2f55]" />
        {/* ribbon */}
        <span className="absolute top-12 bottom-0 left-1/2 z-20 w-6 -translate-x-1/2 bg-[#e9c78b]" />
      </motion.span>
    </button>
  );
}

export function FinalSurprise() {
  const [opened, setOpened] = useState(false);
  const [ended, setEnded] = useState(false);
  const { finale, name } = birthday;
  const [blown, setBlown] = useState(false);

  function unwrap() {
    setOpened(true);
    document.getElementById("surprise")?.scrollIntoView();
  }

  return (
    <section
      id="surprise"
      tabIndex={-1}
      aria-label="The final surprise"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 py-28 text-center outline-none"
      style={{ background: "radial-gradient(90% 60% at 50% 100%, var(--color-plum), transparent 70%), var(--color-midnight)" }}
    >
      <Starfield count={60} motes={8} />
      <AnimatePresence mode="wait" initial={false}>
        {!opened ? (
          <motion.div key="gift" exit={{ opacity: 0, scale: 1.4, filter: "blur(12px)" }} transition={{ duration: 0.7 }} className="relative">
            <Reveal>
              <p className="font-script text-xl text-blush italic">The last chapter</p>
              <h2 className="mt-4 mb-16 font-display text-4xl text-balance sm:text-6xl">{finale.giftPrompt}</h2>
              <GiftBox onOpen={unwrap} />
              <p className="mt-10 text-xs tracking-[0.3em] text-cream/70 uppercase">Tap to unwrap</p>
            </Reveal>
          </motion.div>
        ) : (
          <motion.div
            key="reveal"
            tabIndex={-1}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease }}
            onAnimationComplete={(definition) => {
              // Child animations don't bubble here, so this runs once, on arrival.
              if (typeof definition === "object") document.getElementById("surprise")?.focus({ preventScroll: true });
            }}
            className="relative w-full max-w-2xl outline-none"
          >
            <Cake lit={!blown} />
            <h2 className="mt-12 font-display text-3xl sm:text-5xl">
              Happy Birthday,
              <motion.span
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.6, delay: 1, ease }}
                className="glow-text block py-3 font-script text-8xl italic sm:text-9xl"
              >
                {name}
              </motion.span>
            </h2>
            {!blown ? (
              <div className="mt-8">
                <p className="font-script text-2xl italic">Close your eyes and make a wish.</p>
                <button
                  type="button"
                  onClick={() => setBlown(true)}
                  className="mt-5 min-h-12 rounded-full bg-blush px-8 text-sm text-midnight shadow-lg"
                >
                  Blow out the candles
                </button>
              </div>
            ) : (
              <>
                <div className="mt-8">
                  <MessageBox label="What did you wish for?" send="Share it with me" />
                </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.6, delay: 0.8 }}
              className="mx-auto mt-6 max-w-lg font-script text-2xl leading-relaxed text-pretty italic sm:text-3xl"
            >
              {finale.message}
            </motion.p>
            <div className="mt-10">
              <VoiceNote />
            </div>
            <button
              type="button"
              onClick={() => setEnded(true)}
              className="mx-auto mt-12 block min-h-12 rounded-full border border-blush/50 px-7 text-sm transition-colors duration-500 hover:bg-cream hover:text-midnight"
            >
              Close for now
            </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Outside the animated wrapper: a transformed parent would trap position:fixed. */}
      {opened && <Confetti />}

      {/* Cinematic fade-out */}
      <Dialog open={ended} onOpenChange={setEnded}>
        <DialogContent
          showCloseButton={false}
          className="flex h-svh w-screen max-w-none flex-col items-center justify-center rounded-none bg-[#07040c] p-6 text-center text-[#f9e8ef] ring-0 duration-[1800ms] data-open:zoom-in-100 data-closed:zoom-out-100 sm:max-w-none"
        >
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2.5, delay: 1.5 }}>
            <DialogTitle className="font-script text-4xl leading-snug italic sm:text-6xl">{finale.farewell}</DialogTitle>
            <p className="mt-8 text-xs tracking-[0.35em] text-[#e7a1c4] uppercase">
              For {name} · {birthday.from}
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.5 }}>
            <DialogClose className="mt-16 min-h-12 rounded-full px-6 text-sm text-[#f9e8ef]/70 underline underline-offset-8 hover:text-[#f9e8ef]">
              Stay a little longer
            </DialogClose>
          </motion.div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
