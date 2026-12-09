"use client";

// Twinkling stars, after Aceternity's (via Milo), drawn like the reference: sparse tiny white dots of a few
// sizes, plus the odd faint "+" cross. Sharp on high-DPI screens; a fresh sky whenever the size changes.

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  radius: number;
  base: number;
  twinkleSpeed: number;
  phase: number;
  cross: boolean;
};

type StarsBackgroundProps = {
  className?: string;
  /** dots per CSS pixel² */
  starDensity?: number;
  /** "+" crosses per CSS pixel² */
  crossDensity?: number;
  starColor?: string; // "r, g, b"
};

export function StarsBackground({
  className = "",
  starDensity = 0.00007,
  crossDensity = 0.000006,
  starColor = "255, 255, 255",
}: StarsBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const generate = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const area = width * height;
      const dots = Math.floor(area * starDensity);
      const crosses = Math.floor(area * crossDensity);
      stars = Array.from({ length: dots + crosses }, (_, i) => {
        const cross = i >= dots;
        // mostly pin-pricks, a few brighter ones
        const big = Math.random() < 0.15;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: cross ? 4 + Math.random() * 2 : big ? 1 + Math.random() * 0.5 : 0.4 + Math.random() * 0.5,
          base: cross ? 0.35 + Math.random() * 0.25 : 0.4 + Math.random() * 0.6,
          twinkleSpeed: 0.6 + Math.random() * 1.6,
          phase: Math.random() * Math.PI * 2,
          cross,
        };
      });
    };

    const observer = new ResizeObserver(generate);
    observer.observe(canvas);
    generate();

    let frame = 0;
    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = now / 1000;
      for (const s of stars) {
        const twinkle = reduceMotion ? 1 : 0.55 + 0.45 * Math.sin(t * s.twinkleSpeed + s.phase);
        const alpha = s.base * twinkle;
        if (s.cross) {
          ctx.strokeStyle = `rgba(${starColor}, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(s.x - s.radius, s.y);
          ctx.lineTo(s.x + s.radius, s.y);
          ctx.moveTo(s.x, s.y - s.radius);
          ctx.lineTo(s.x, s.y + s.radius);
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(${starColor}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [starDensity, crossDensity, starColor]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
