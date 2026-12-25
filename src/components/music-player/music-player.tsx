"use client";

import { Music, Pause } from "lucide-react";
import { useState } from "react";
import { birthday } from "@/config/birthday";
import { isDev } from "../shared/assets";
import { useAudio } from "./audio-context";

export function MusicPlayer({ atTop = false }: { atTop?: boolean }) {
  const { available, playing, toggle } = useAudio();
  const [hint, setHint] = useState(false);

  // Without a song file there's nothing to offer her; in development, explain why.
  if (!available && !isDev) return null;

  return (
    <div className={`fixed right-4 z-40 flex items-end gap-2 ${atTop ? "top-3 flex-col-reverse" : "bottom-4 flex-col"}`}>
      {hint && (
        <p role="status" className="max-w-60 rounded-xl bg-plum px-4 py-3 text-xs leading-relaxed shadow-xl">
          Add your song at <code>public{birthday.audio.music}</code>
        </p>
      )}
      <button
        type="button"
        onClick={available ? toggle : () => setHint((h) => !h)}
        aria-label={playing ? "Pause music" : "Play music"}
        className="flex h-12 min-w-12 items-center justify-center gap-3 rounded-full border border-cream/15 bg-midnight/90 px-4 text-sm shadow-lg transition-colors hover:border-blush/60"
      >
        {playing ? (
          <>
            <Pause aria-hidden className="size-4 text-blush" />
            <span aria-hidden className="flex h-4 items-end gap-0.5">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="w-0.5 animate-pulse bg-blush" style={{ height: `${[60, 100, 75, 45][i]}%`, animationDelay: `${i * 180}ms` }} />
              ))}
            </span>
          </>
        ) : (
          <>
            <Music aria-hidden className="size-4 text-blush" />
            <span className="hidden sm:inline">{birthday.audio.musicTitle}</span>
          </>
        )}
      </button>
    </div>
  );
}
