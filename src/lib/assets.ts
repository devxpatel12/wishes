import { existsSync } from "node:fs";
import path from "node:path";
import { birthday } from "@/config/birthday";

/** Server-only: which configured files actually exist in /public. */
export function findAvailableAssets(): string[] {
  const configured = [
    ...birthday.timeline.map((m) => m.image),
    ...birthday.memories.map((m) => m.image),
    ...birthday.future.places.map((p) => p.image),
    birthday.audio.music,
    birthday.audio.voiceNote,
  ];
  return configured.filter(
    (src): src is string => !!src && existsSync(path.join(process.cwd(), "public", src)),
  );
}
