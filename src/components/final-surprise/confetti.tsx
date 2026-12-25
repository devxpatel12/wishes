"use client";

import { useEffect, useRef } from "react";

const colors = ["#e7a1c4", "#f9e8ef", "#a75c83", "#e9c78b", "#c9a7e0"];

/** One burst of canvas confetti; the animation loop stops itself when it has fallen. */
export function Confetti() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    el.width = w * dpr;
    el.height = h * dpr;
    ctx.scale(dpr, dpr);

    const pieces = Array.from({ length: w < 640 ? 110 : 200 }, (_, i) => {
      const side = i % 2 ? 1 : -1;
      return {
        x: w / 2 + side * Math.random() * 40,
        y: h * 0.6,
        vx: side * Math.random() * (w / 110) + (Math.random() - 0.5) * 3,
        vy: -(Math.random() * 14 + 7),
        size: Math.random() * 6 + 4,
        spin: Math.random() * Math.PI,
        color: colors[i % colors.length],
      };
    });

    let frame = 0;
    let previous = performance.now();
    const started = previous;
    const draw = (now: number) => {
      const dt = Math.min((now - previous) / 16.7, 3); // same speed at 60Hz and 120Hz
      previous = now;
      const age = now - started;
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = Math.max(0, Math.min(1, (6000 - age) / 1500));
      for (const p of pieces) {
        p.vy += 0.28 * dt;
        p.vx *= 0.985 ** dt;
        p.vy *= 0.985 ** dt;
        p.x += (p.vx + Math.sin(p.spin) * 0.8) * dt;
        p.y += p.vy * dt;
        p.spin += 0.12 * dt;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.spin);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, (p.size / 2) * Math.abs(Math.cos(p.spin * 1.7)) + 1);
        ctx.restore();
      }
      if (age < 6000) frame = requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, w, h);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={canvas} aria-hidden className="pointer-events-none fixed inset-0 z-50 size-full" />;
}
