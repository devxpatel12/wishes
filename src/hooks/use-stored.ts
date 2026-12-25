"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

// localhost ports and shared domains are reused by other apps, so keys are namespaced.
const PREFIX = "little-universe:";

/** Anything unreadable or of the wrong kind is ignored rather than crashing the page. */
function parse<T>(raw: string | null, fallback: T): T {
  if (raw === null) return fallback;
  try {
    const value: unknown = JSON.parse(raw);
    const sameKind = typeof value === typeof fallback && Array.isArray(value) === Array.isArray(fallback);
    return sameKind ? (value as T) : fallback;
  } catch {
    return fallback;
  }
}

const listeners = new Set<() => void>();
const memory = new Map<string, string>(); // fallback when storage is blocked

function read(key: string) {
  try {
    return localStorage.getItem(key) ?? memory.get(key) ?? null;
  } catch {
    return memory.get(key) ?? null;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** State remembered on this device only. */
export function useStored<T>(name: string, fallback: T) {
  const key = PREFIX + name;
  const raw = useSyncExternalStore(subscribe, () => read(key), () => null);
  const value = useMemo(() => parse(raw, fallback), [raw, fallback]);
  const set = useCallback(
    (next: T) => {
      const text = JSON.stringify(next);
      memory.set(key, text);
      try {
        localStorage.setItem(key, text);
      } catch {}
      listeners.forEach((l) => l());
    },
    [key],
  );
  return [value, set] as const;
}
