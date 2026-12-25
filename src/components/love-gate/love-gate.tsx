"use client";

import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { Heart, LockOpen } from "lucide-react";
import { useRef, useState } from "react";
import { birthday } from "@/config/birthday";
import { Confetti } from "../final-surprise/confetti";
import { Starfield } from "../shared/starfield";
import { Hearts } from "./hearts";

const { quiz } = birthday;
const moods = ["🥰", "🥺", "😢", "😭", "💔"];
/** Where the "no" button sits, as fractions of the space it can roam. */
const home = { x: 0.5, y: 0, spin: 0 };

/** The front door: she gets into the story once every question has a "yes". */
export function LoveGate({ onUnlock }: { onUnlock: () => void }) {
  const [step, setStep] = useState(0);
  const [dodges, setDodges] = useState(0);
  const [spot, setSpot] = useState(home);
  const shake = useAnimationControls();
  const reduced = useReducedMotion();
  const question = quiz.questions[step];
  // After a tap, phones also fire imitation mouse events, which would dodge a second time.
  const usesTouch = useRef(false);

  /** Switch sides and rows, so it always lands clear of the finger or pointer that chased it. */
  function dodge() {
    setSpot((from) => ({
      x: from.x > 0.5 ? Math.random() * 0.3 : 0.7 + Math.random() * 0.3,
      y: from.y > 0.5 ? Math.random() * 0.15 : 0.85 + Math.random() * 0.15,
      spin: from.spin + (Math.random() > 0.5 ? 360 : -360),
    }));
    setDodges((n) => n + 1);
    if (!reduced) void shake.start({ x: [0, -10, 10, -6, 6, 0], transition: { duration: 0.4 } });
  }

  function answer() {
    setStep((n) => n + 1);
    setSpot(home);
    setDodges(0);
  }

  return (
    <motion.main
      id="gate"
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.15, filter: "blur(12px)" }}
      transition={{ duration: 0.8 }}
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 py-8 text-center outline-none"
      style={{ background: "radial-gradient(80% 50% at 50% 50%, var(--color-plum), transparent 75%), var(--color-midnight)" }}
    >
      <Starfield count={60} motes={14} />

      {/* Progress: one heart fills for each answer */}
      <div className="relative flex gap-3" role="img" aria-label={`${step} of ${quiz.questions.length} answered`}>
        {quiz.questions.map((q, i) => (
          <motion.span key={q.ask} animate={{ scale: i < step ? [1, 1.6, 1.15] : 1 }}>
            <Heart aria-hidden className={i < step ? "size-7 fill-blush text-blush" : "size-7 text-blush/50"} />
          </motion.span>
        ))}
      </div>

      {question ? (
        <motion.div animate={shake} className="relative flex w-full max-w-md flex-col items-center">
          <h1 className="mt-3 text-xs tracking-[0.3em] text-blush uppercase">{quiz.eyebrow}</h1>
          <motion.span
            key={`${step}-${Math.min(dodges, 4)}`}
            aria-hidden
            initial={{ scale: 0.3, rotate: -25 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
            className="mt-3 block text-6xl"
          >
            {moods[Math.min(dodges, moods.length - 1)]}
          </motion.span>
          <AnimatePresence mode="wait">
            <motion.p
              key={step}
              aria-live="polite"
              initial={{ opacity: 0, x: 60, rotate: 4 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              exit={{ opacity: 0, x: -60, rotate: -4 }}
              className="mt-3 flex min-h-20 items-center font-script text-3xl leading-tight text-balance italic sm:text-4xl"
            >
              {question.ask}
            </motion.p>
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={answer}
            animate={{ scale: 1 + Math.min(dodges, 5) * 0.07 }}
            className="relative z-10 mt-6 flex min-h-14 items-center gap-2 rounded-full bg-blush px-8 text-base font-medium text-midnight shadow-[0_0_50px_-4px_var(--color-blush)]"
          >
            {question.yes} <Heart aria-hidden className="size-4 animate-pulse fill-current" />
          </motion.button>

          <div className="relative mt-6 h-40 w-full">
            {/* Runs from a mouse on hover, from a finger on touch, and from the keyboard on press. */}
            <motion.button
              type="button"
              initial={false}
              animate={{
                left: `${spot.x * 100}%`,
                top: `${spot.y * 100}%`,
                x: `${-spot.x * 100}%`,
                y: `${-spot.y * 100}%`,
                rotate: spot.spin,
                scale: Math.max(0.75, 1 - dodges * 0.04),
              }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              onPointerEnter={(e) => e.pointerType === "mouse" && !usesTouch.current && dodge()}
              onPointerDown={(e) => {
                if (e.pointerType === "mouse") return;
                usesTouch.current = true;
                dodge();
              }}
              onClick={(e) => e.detail === 0 && dodge()}
              className="absolute min-h-12 touch-manipulation rounded-full border border-cream/30 bg-midnight/70 px-6 text-sm whitespace-nowrap select-none"
            >
              {dodges === 0 ? question.no : quiz.noLabels[(dodges - 1) % quiz.noLabels.length]}
            </motion.button>
          </div>
          <p role="status" className="min-h-8 font-script text-2xl text-blush italic">
            {dodges > 0 && quiz.teases[(dodges - 1) % quiz.teases.length]}
          </p>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 160, damping: 12 }}
          className="relative mt-8 flex flex-col items-center"
        >
          <LockOpen aria-hidden className="size-8 text-blush" />
          <motion.span animate={{ scale: [1, 1.18, 1] }} transition={{ duration: 0.9, repeat: Infinity }} className="mt-6 block">
            <Heart aria-hidden className="size-32 fill-rose text-rose drop-shadow-[0_0_40px_var(--color-blush)]" />
          </motion.span>
          <h1 className="glow-text mt-6 max-w-md font-display text-3xl text-balance sm:text-5xl">{quiz.success}</h1>
          <button type="button" onClick={onUnlock} className="mt-8 min-h-14 rounded-full bg-blush px-8 font-medium text-midnight">
            {quiz.enter}
          </button>
        </motion.div>
      )}

      {step > 0 && <Hearts key={step} count={18} />}
      {!question && (
        <>
          <Hearts count={30} rain />
          <Confetti />
        </>
      )}
    </motion.main>
  );
}
