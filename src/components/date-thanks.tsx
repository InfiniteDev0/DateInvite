"use client";

// After Accept: "Thank you, (name) 🥺" in the middle of the sky, while fireworks of confetti (Magic UI's
// Fireworks example, on canvas-confetti) burst from both sides for five seconds.

import { useEffect } from "react";
import confetti from "canvas-confetti";
import { tidy } from "@/components/date-ask";

const DURATION_MS = 5 * 1000;

function fireworks() {
  const animationEnd = Date.now() + DURATION_MS;
  /* above the sky and the words (they sit at z-10); disabled for people who ask for reduced motion */
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 30, disableForReducedMotion: true };
  const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

  const interval = window.setInterval(() => {
    const timeLeft = animationEnd - Date.now();
    if (timeLeft <= 0) return clearInterval(interval);

    const particleCount = 50 * (timeLeft / DURATION_MS);
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
  }, 250);

  return () => {
    clearInterval(interval);
    confetti.reset();
  };
}

export function DateThanks({ name }: { name: string }) {
  useEffect(() => fireworks(), []);

  return (
    <div className="fixed inset-0 z-10 grid place-items-center p-6">
      <p className="font-primary flex flex-col items-center gap-3 text-center text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.15] tracking-[-0.01em] text-neutral-900">
        <span aria-hidden className="pop-in text-[1.6em] leading-none">
          🥺
        </span>
        <span className="word-in" style={{ animationDelay: "200ms" }}>
          Thank you, {tidy(name)}
        </span>
      </p>
    </div>
  );
}
