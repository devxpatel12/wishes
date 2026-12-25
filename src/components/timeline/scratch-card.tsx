"use client";

import { useEffect, useRef, useState } from "react";
import type { Milestone } from "@/config/birthday";
import { Photo } from "../shared/photo";

const BRUSH = 26;

/** A memory hidden under rose-gold foil. Rub it away, or use the button. */
export function ScratchCard({ memory, onReveal }: { memory: Milestone; onReveal: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d", { willReadFrequently: true });
    if (!el || !ctx) return;
    el.width = el.offsetWidth;
    el.height = el.offsetHeight;
    const foil = ctx.createLinearGradient(0, 0, el.width, el.height);
    foil.addColorStop(0, "#c9789f");
    foil.addColorStop(0.5, "#f3c9b8");
    foil.addColorStop(1, "#a75c83");
    ctx.fillStyle = foil;
    ctx.fillRect(0, 0, el.width, el.height);
    ctx.fillStyle = "#2a1830";
    ctx.textAlign = "center";
    ctx.font = "italic 24px Georgia, serif";
    ctx.fillText("Scratch me", el.width / 2, el.height / 2);
    ctx.font = "13px system-ui, sans-serif";
    ctx.fillText("rub side to side", el.width / 2, el.height / 2 + 26);
  }, []);

  function reveal() {
    setRevealed(true);
    onReveal();
  }

  function scratch(e: React.PointerEvent<HTMLCanvasElement>) {
    const el = e.currentTarget;
    const ctx = el.getContext("2d");
    if (!ctx || revealed) return;
    const box = el.getBoundingClientRect();
    const point = {
      x: ((e.clientX - box.left) / box.width) * el.width,
      y: ((e.clientY - box.top) / box.height) * el.height,
    };
    const from = last.current ?? point;
    last.current = point;
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = BRUSH * 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(point.x + 0.1, point.y);
    ctx.stroke();
  }

  /** Once about 40% is cleared, lift the rest of the foil. */
  function check() {
    last.current = null;
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx || revealed) return;
    const { data } = ctx.getImageData(0, 0, el.width, el.height);
    let clear = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 64) {
      total += 1;
      if (data[i] === 0) clear += 1;
    }
    if (clear / total > 0.4) reveal();
  }

  return (
    <div>
      <div className="paper relative overflow-hidden rounded-2xl p-3 pb-5 text-center shadow-xl">
        <div aria-hidden={!revealed}>
          <div className="relative aspect-square overflow-hidden rounded-xl">
            <Photo src={memory.image} alt={memory.imageAlt ?? memory.title} sizes="320px" />
          </div>
          <p className="mt-4 text-[10px] tracking-[0.25em] uppercase opacity-70">{memory.date}</p>
          <h3 className="mt-1 font-display text-xl">{memory.title}</h3>
          <p className="mt-2 px-2 font-script text-lg leading-snug italic">{memory.description}</p>
        </div>
        <canvas
          ref={canvas}
          aria-hidden
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            scratch(e);
          }}
          onPointerMove={(e) => e.buttons > 0 && scratch(e)}
          onPointerUp={check}
          onPointerCancel={check}
          className={`absolute inset-0 size-full cursor-grab touch-pan-y transition-opacity duration-700 ${revealed ? "pointer-events-none opacity-0" : ""}`}
        />
      </div>
      <button
        type="button"
        onClick={reveal}
        disabled={revealed}
        className="mx-auto mt-2 block min-h-11 px-3 text-xs text-blush underline underline-offset-4 disabled:invisible"
      >
        Just show me
      </button>
    </div>
  );
}
