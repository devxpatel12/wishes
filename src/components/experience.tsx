"use client";

import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { useEffect, useState } from "react";
import { Coupons } from "./coupons/coupons";
import { StarHeart } from "./stars/star-heart";
import { BirthdayHero } from "./birthday-hero/birthday-hero";
import { FinalSurprise } from "./final-surprise/final-surprise";
import { LoveGate } from "./love-gate/love-gate";
import { Intro } from "./intro/intro";
import { LoveLetter } from "./love-letter/love-letter";
import { MusicPlayer } from "./music-player/music-player";
import { AudioProvider } from "./music-player/audio-context";
import { AssetsProvider } from "./shared/assets";
import { ProgressNav } from "./shared/progress-nav";
import { Timeline } from "./timeline/timeline";

export function Experience({ availableAssets }: { availableAssets: string[] }) {
  const [stage, setStage] = useState<"intro" | "gate" | "story">("intro");

  useEffect(() => {
    if (stage === "intro") return;
    window.scrollTo({ top: 0, behavior: "instant" });
    // Move keyboard and screen-reader focus into the new page.
    document.getElementById(stage === "gate" ? "gate" : "welcome")?.focus({ preventScroll: true });
  }, [stage]);

  return (
    <MotionConfig reducedMotion="user">
      <AssetsProvider assets={availableAssets}>
        <AudioProvider>
          <AnimatePresence mode="wait" initial={false}>
            {stage === "intro" ? (
              <Intro key="intro" onEnter={() => setStage("gate")} />
            ) : stage === "gate" ? (
              <LoveGate key="gate" onUnlock={() => setStage("story")} />
            ) : (
              <motion.div key="story" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6 }}>
                <ProgressNav />
                <main>
                  <BirthdayHero />
                  <Timeline />
                  <StarHeart />
                  <Coupons />
                  <LoveLetter />
                  <FinalSurprise />
                </main>
              </motion.div>
            )}
          </AnimatePresence>
          {stage !== "intro" && <MusicPlayer atTop={stage === "gate"} />}
        </AudioProvider>
      </AssetsProvider>
    </MotionConfig>
  );
}
