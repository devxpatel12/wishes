"use client";

import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { useEffect, useState } from "react";
import { BirthdayHero } from "./birthday-hero/birthday-hero";
import { FinalSurprise } from "./final-surprise/final-surprise";
import { FutureDreams } from "./future-dreams/future-dreams";
import { Intro } from "./intro/intro";
import { OpenWhen } from "./letters/open-when";
import { LoveLetter } from "./love-letter/love-letter";
import { LoveReasons } from "./love-reasons/love-reasons";
import { Memories } from "./memories/memories";
import { MusicPlayer } from "./music-player/music-player";
import { AudioProvider } from "./music-player/audio-context";
import { AssetsProvider } from "./shared/assets";
import { ProgressNav } from "./shared/progress-nav";
import { Timeline } from "./timeline/timeline";

export function Experience({ availableAssets }: { availableAssets: string[] }) {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!entered) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    // Move keyboard and screen-reader focus into the new page.
    document.getElementById("welcome")?.focus({ preventScroll: true });
  }, [entered]);

  return (
    <MotionConfig reducedMotion="user">
      <AssetsProvider assets={availableAssets}>
        <AudioProvider>
          <AnimatePresence mode="wait" initial={false}>
            {!entered ? (
              <Intro key="intro" onEnter={() => setEntered(true)} />
            ) : (
              <motion.div key="story" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6 }}>
                <ProgressNav />
                <main>
                  <BirthdayHero />
                  <Timeline />
                  <LoveReasons />
                  <Memories />
                  <OpenWhen />
                  <FutureDreams />
                  <LoveLetter />
                  <FinalSurprise />
                </main>
                <MusicPlayer />
              </motion.div>
            )}
          </AnimatePresence>
        </AudioProvider>
      </AssetsProvider>
    </MotionConfig>
  );
}
