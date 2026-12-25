"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { birthday } from "@/config/birthday";
import { useHasAsset } from "../shared/assets";

const VOLUME = 0.5;
const DUCKED = 0.08;

type AudioState = {
  available: boolean;
  playing: boolean;
  toggle: () => void;
  /** Lower the music while the voice note plays. */
  duck: (on: boolean) => void;
};

const AudioContext = createContext<AudioState | null>(null);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const available = useHasAsset(birthday.audio.music);
  const audio = useRef<HTMLAudioElement | null>(null);
  const timer = useRef<number>(undefined);
  const ducked = useRef(false);
  const [playing, setPlaying] = useState(false);

  // Note: iOS ignores programmatic volume, so fades are simply instant there.
  const fadeTo = useCallback((target: number, done?: () => void) => {
    const el = audio.current;
    if (!el) return;
    window.clearInterval(timer.current);
    const start = el.volume;
    let step = 0;
    timer.current = window.setInterval(() => {
      step += 1;
      el.volume = Math.min(1, Math.max(0, start + ((target - start) * step) / 20));
      if (step >= 20) {
        window.clearInterval(timer.current);
        done?.();
      }
    }, 50);
  }, []);

  // Created only on the first press, so nothing downloads or plays uninvited.
  const toggle = useCallback(() => {
    if (!audio.current) {
      audio.current = new Audio(birthday.audio.music);
      audio.current.loop = true;
      audio.current.volume = 0;
    }
    const el = audio.current;
    if (playing) {
      setPlaying(false);
      fadeTo(0, () => el.pause());
    } else {
      setPlaying(true);
      el.play().then(
        () => fadeTo(ducked.current ? DUCKED : VOLUME),
        () => setPlaying(false),
      );
    }
  }, [playing, fadeTo]);

  const duck = useCallback(
    (on: boolean) => {
      ducked.current = on;
      if (audio.current && !audio.current.paused) fadeTo(on ? DUCKED : VOLUME);
    },
    [fadeTo],
  );

  useEffect(
    () => () => {
      window.clearInterval(timer.current);
      audio.current?.pause();
    },
    [],
  );

  const value = useMemo(() => ({ available, playing, toggle, duck }), [available, playing, toggle, duck]);
  return <AudioContext value={value}>{children}</AudioContext>;
}

export function useAudio() {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error("useAudio must be used inside AudioProvider");
  return ctx;
}
