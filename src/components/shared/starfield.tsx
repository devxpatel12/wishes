import { seeded } from "@/lib/random";
import { cn } from "@/lib/utils";

/** CSS-only stars and drifting motes: no JavaScript cost per frame. */
export function Starfield({ count = 60, motes = 10, className }: { count?: number; motes?: number; className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="absolute animate-twinkle rounded-full bg-spark"
          style={
            {
              left: `${(seeded(i) * 100).toFixed(3)}%`,
              top: `${(seeded(i + 500) * 100).toFixed(3)}%`,
              width: seeded(i + 900) > 0.85 ? 3 : 1.5,
              height: seeded(i + 900) > 0.85 ? 3 : 1.5,
              "--duration": `${(3 + seeded(i + 40) * 5).toFixed(2)}s`,
              animationDelay: `${(-seeded(i + 80) * 8).toFixed(2)}s`,
            } as React.CSSProperties
          }
        />
      ))}
      {Array.from({ length: motes }, (_, i) => (
        <span
          key={`m${i}`}
          className="absolute size-(--mote-size) animate-drift rounded-(--mote-radius) bg-spark/60 shadow-[0_0_14px_4px_rgb(231_161_196/0.35)]"
          style={
            {
              left: `${(seeded(i + 1200) * 100).toFixed(3)}%`,
              top: `${(seeded(i + 1300) * 100).toFixed(3)}%`,
              "--duration": `${(11 + seeded(i + 1400) * 10).toFixed(2)}s`,
              animationDelay: `${(-seeded(i + 1500) * 12).toFixed(2)}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
