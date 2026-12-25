"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const HOLD_MS = 1500;

/** Press and hold until the ring closes. Keyboard users just press Enter or Space. */
export function HoldToOpen({ onComplete }: { onComplete: () => void }) {
  const [holding, setHolding] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function start() {
    setHolding(true);
    timer.current = window.setTimeout(onComplete, HOLD_MS);
  }
  function stop() {
    setHolding(false);
    window.clearTimeout(timer.current);
  }

  return (
    <button
      type="button"
      aria-label="Press and hold to open my letter"
      onPointerDown={start}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onClick={(e) => e.detail === 0 && onComplete()}
      onContextMenu={(e) => e.preventDefault()}
      className="relative mx-auto mt-10 flex size-24 touch-manipulation items-center justify-center rounded-full select-none [-webkit-touch-callout:none]"
    >
      <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90 text-blush">
        <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeOpacity={0.2} strokeWidth={3} />
        <motion.circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: holding ? 1 : 0, opacity: holding ? 1 : 0 }}
          transition={{ duration: holding ? HOLD_MS / 1000 : 0.3, ease: "linear" }}
        />
      </svg>
      <motion.span animate={{ scale: holding ? 1.4 : 1 }} transition={{ duration: HOLD_MS / 1000 }}>
        <Heart aria-hidden className="size-9 fill-rose text-rose" />
      </motion.span>
    </button>
  );
}
