"use client";

import Image from "next/image";
import { useState } from "react";
import { Sparkle } from "lucide-react";
import { cn } from "@/lib/utils";
import { seeded } from "@/lib/random";
import { isDev, useHasAsset } from "./assets";

type PhotoProps = {
  src?: string;
  alt: string;
  sizes: string;
  className?: string;
  fit?: "cover" | "contain";
};

/** A local photo, or a quiet "night sky" placeholder until you add one. Parent sets the size. */
export function Photo({ src, alt, sizes, className, fit = "cover" }: PhotoProps) {
  const exists = useHasAsset(src);
  const [failed, setFailed] = useState(false);

  if (src && exists && !failed) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        onError={() => setFailed(true)}
        className={cn(fit === "cover" ? "object-cover" : "object-contain", className)}
      />
    );
  }

  const seed = (src ?? alt).split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return (
    <div
      role="img"
      aria-label={`${alt} (photo coming soon)`}
      className={cn("absolute inset-0 overflow-hidden", className)}
      style={{
        background: `radial-gradient(90% 70% at ${20 + seeded(seed) * 60}% ${20 + seeded(seed + 1) * 50}%, #a75c83 0%, #4b284f 45%, #1d1330 100%)`,
      }}
    >
      {Array.from({ length: 14 }, (_, i) => (
        <span
          key={i}
          className="absolute size-0.5 rounded-full bg-white/70"
          style={{ left: `${seeded(seed + i * 3) * 100}%`, top: `${seeded(seed + i * 7) * 100}%` }}
        />
      ))}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-3 text-center text-[#f9e8ef]">
        <Sparkle aria-hidden className="size-5 opacity-80" strokeWidth={1} />
        <span className="font-script text-lg italic">our little moment</span>
        {isDev && src && <code className="text-[10px] break-all opacity-70">public{src}</code>}
      </div>
    </div>
  );
}
