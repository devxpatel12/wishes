"use client";

import { Mic } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAudio } from "../music-player/audio-context";

const LOUDNESS = 0.18; // raise if room noise blows them out, lower if her breath doesn't

/** Blow out the candles for real through the microphone, or with a tap. Nothing is recorded. */
export function BlowControls({ onBlow }: { onBlow: () => void }) {
  const [state, setState] = useState<"idle" | "listening" | "unavailable">("idle");
  const cleanup = useRef<() => void>(undefined);
  const mounted = useRef(true);
  const { duck } = useAudio();

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      cleanup.current?.();
    };
  }, []);

  async function listen() {
    setState("listening");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { noiseSuppression: false, echoCancellation: true, autoGainControl: false },
      });
      const stopStream = () => stream.getTracks().forEach((t) => t.stop());
      if (!mounted.current) return stopStream(); // she tapped instead while being asked

      const context = new AudioContext();
      const analyser = context.createAnalyser();
      context.createMediaStreamSource(stream).connect(analyser);
      const samples = new Float32Array(analyser.fftSize);
      duck(true);

      let loud = 0;
      const timer = window.setInterval(() => {
        analyser.getFloatTimeDomainData(samples);
        const rms = Math.sqrt(samples.reduce((sum, s) => sum + s * s, 0) / samples.length);
        loud = rms > LOUDNESS ? loud + 1 : 0;
        if (loud >= 4) onBlow();
      }, 60);

      cleanup.current = () => {
        window.clearInterval(timer);
        stopStream();
        void context.close();
        duck(false);
      };
    } catch {
      setState("unavailable");
    }
  }

  return (
    <div className="mt-8">
      <p className="font-script text-2xl italic">Close your eyes and make a wish.</p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        {state === "idle" && (
          <button type="button" onClick={listen} className="flex min-h-12 items-center gap-2 rounded-full bg-blush px-6 text-sm text-midnight shadow-lg">
            <Mic aria-hidden className="size-4" /> Blow with your breath
          </button>
        )}
        <button type="button" onClick={onBlow} className="min-h-12 rounded-full border border-blush/60 px-6 text-sm">
          Tap to blow them out
        </button>
      </div>
      <p role="status" className="mt-3 text-sm text-blush">
        {state === "listening" && "Now blow gently into your phone…"}
        {state === "unavailable" && "The microphone isn't available, so tap instead."}
      </p>
    </div>
  );
}
