"use client";

import { Flower2, Moon } from "lucide-react";
import { useEffect } from "react";
import { useStored } from "@/hooks/use-stored";

export function ThemeToggle() {
  const [theme, setTheme] = useStored<"rose" | "midnight">("theme", "rose");
  const dark = theme === "midnight";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#160f25" : "#fff4f2");
  }, [theme, dark]);

  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "rose" : "midnight")}
      aria-label={dark ? "Switch to rose garden theme" : "Switch to midnight theme"}
      className="fixed top-3 right-3 z-40 flex size-11 items-center justify-center rounded-full border border-blush/30 bg-midnight/80 text-blush shadow-md"
    >
      {dark ? <Flower2 aria-hidden className="size-4" /> : <Moon aria-hidden className="size-4" />}
    </button>
  );
}
