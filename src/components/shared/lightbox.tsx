"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState } from "react";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Photo } from "./photo";

export type LightboxItem = { image?: string; alt: string; caption?: string; date?: string };

type Props = {
  items: LightboxItem[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
};

const control = "flex size-12 items-center justify-center rounded-full border border-cream/20 bg-midnight/80 hover:bg-plum";

export function Lightbox({ items, index, onIndexChange }: Props) {
  const touchX = useRef(0);
  // Keep the last picture on screen while the dialog animates closed.
  const [current, setCurrent] = useState(0);
  if (index !== null && index !== current) setCurrent(index);
  const item = items[current];
  const many = items.length > 1;
  const step = (d: number) => onIndexChange((current + d + items.length) % items.length);

  return (
    <Dialog open={index !== null} onOpenChange={(open) => !open && onIndexChange(null)}>
      <DialogContent
        showCloseButton={false}
        className="max-w-[calc(100%-1.5rem)] gap-3 bg-transparent p-0 ring-0 sm:max-w-3xl"
        onKeyDown={(e) => {
          if (!many) return;
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (many && Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        }}
      >
        <div className="relative h-[65svh] overflow-hidden rounded-lg">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <Photo src={item.image} alt={item.alt} fit="contain" sizes="(max-width: 768px) 100vw, 768px" />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="text-center">
          <DialogTitle className="font-script text-2xl leading-snug italic">{item.caption ?? item.alt}</DialogTitle>
          {item.date && <p className="mt-1 text-xs tracking-widest text-blush uppercase">{item.date}</p>}
        </div>
        <div className="flex justify-center gap-3">
          {many && (
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={control}>
              <ChevronLeft className="size-5" aria-hidden />
            </button>
          )}
          <DialogClose aria-label="Close photo" className={control}>
            <X className="size-5" aria-hidden />
          </DialogClose>
          {many && (
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className={control}>
              <ChevronRight className="size-5" aria-hidden />
            </button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
