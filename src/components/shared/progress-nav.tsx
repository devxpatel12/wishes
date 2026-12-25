"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { List, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const chapters = [
  { id: "welcome", label: "Happy Birthday" },
  { id: "story", label: "Our Story" },
  { id: "reasons", label: "Reasons" },
  { id: "memories", label: "Memories" },
  { id: "open-when", label: "Open When" },
  { id: "future", label: "Our Future" },
  { id: "letter", label: "My Letter" },
  { id: "surprise", label: "Surprise" },
];

function useActiveChapter() {
  const [active, setActive] = useState(chapters[0].id);
  useEffect(() => {
    // The chapter crossing the middle of the screen is the current one.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    chapters.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

export function ProgressNav() {
  const active = useActiveChapter();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-40 h-0.5 origin-left bg-linear-to-r from-rose via-blush to-cream"
      />

      {/* Desktop: a column of quiet dots */}
      <nav aria-label="Chapters" className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 lg:block">
        <ul>
          {chapters.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? "location" : undefined} className="group flex items-center justify-end gap-3 py-1.5 pl-3">
                <span className="rounded-full bg-midnight/90 px-3 py-1 text-xs opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {label}
                </span>
                <span
                  className={cn(
                    "size-2 rounded-full border border-blush transition-all duration-500",
                    active === id && "scale-150 bg-blush shadow-[0_0_10px_2px_rgb(231_161_196/0.6)]",
                  )}
                />
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile and tablet: a small chapter menu */}
      <nav aria-label="Chapters" className="fixed bottom-4 left-4 z-40 lg:hidden">
        <AnimatePresence>
          {open && (
            <motion.ul
              id="chapter-menu"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="mb-2 w-52 rounded-2xl border border-cream/10 bg-midnight/95 p-2 shadow-2xl"
            >
              {chapters.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === id ? "location" : undefined}
                    className={cn("block rounded-xl px-3 py-2.5 text-sm", active === id ? "bg-plum text-cream" : "text-cream/75")}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="chapter-menu"
          aria-label={`Chapter menu, now reading ${chapters.find((c) => c.id === active)?.label}`}
          className="flex size-12 items-center justify-center rounded-full border border-cream/15 bg-midnight/90 shadow-lg"
        >
          {open ? <X className="size-4" aria-hidden /> : <List className="size-4" aria-hidden />}
        </button>
      </nav>
    </>
  );
}
