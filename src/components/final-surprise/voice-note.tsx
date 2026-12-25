"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { birthday } from "@/config/birthday";
import { useAudio } from "../music-player/audio-context";
import { isDev, useHasAsset } from "../shared/assets";

export function VoiceNote() {
  const src = birthday.audio.voiceNote;
  const exists = useHasAsset(src);
  const { duck } = useAudio();
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  // Give the music its volume back if this unmounts mid-playback.
  useEffect(() => () => duck(false), [duck]);

  if (!src) return null;
  if (!exists) {
    return isDev ? (
      <p className="text-xs text-cream/60">
        Optional voice note: add <code>public{src}</code>
      </p>
    ) : null;
  }

  function set(on: boolean) {
    setPlaying(on);
    duck(on);
  }

  return (
    <div className="mx-auto flex w-full max-w-sm items-center gap-4 rounded-full border border-blush/30 bg-plum/40 p-2 pr-6">
      <button
        type="button"
        onClick={() => (playing ? audio.current?.pause() : void audio.current?.play().catch(() => set(false)))}
        aria-label={playing ? "Pause my voice note" : "Play my voice note"}
        className="flex size-12 shrink-0 items-center justify-center rounded-full bg-cream text-ink"
      >
        {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
      </button>
      <span className="flex-1 text-left">
        <span className="block font-script text-lg italic">A message in my voice</span>
        <span aria-hidden className="mt-1 block h-px bg-cream/20">
          <span className="block h-px bg-blush" style={{ width: `${progress * 100}%` }} />
        </span>
      </span>
      <audio
        ref={audio}
        src={src}
        preload="none"
        onPlay={() => set(true)}
        onPause={() => set(false)}
        onEnded={() => set(false)}
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
      />
    </div>
  );
}
