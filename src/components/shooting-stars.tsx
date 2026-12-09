"use client";

// Aceternity's shooting stars (via Milo), in white for the night page: a streak that grows as it flies,
// fading to nothing at its tail. One at a time, from a random edge, every few seconds.

import { useEffect, useId, useState } from "react";

type Star = {
  id: number;
  x: number;
  y: number;
  angle: number;
  scale: number;
  speed: number;
  distance: number;
};

const getRandomStartPoint = () => {
  const side = Math.floor(Math.random() * 4);
  const offset = Math.random() * window.innerWidth;
  switch (side) {
    case 0:
      return { x: offset, y: 0, angle: 45 };
    case 1:
      return { x: window.innerWidth, y: offset, angle: 135 };
    case 2:
      return { x: offset, y: window.innerHeight, angle: 225 };
    default:
      return { x: 0, y: offset, angle: 315 };
  }
};

type ShootingStarsProps = {
  className?: string;
  minSpeed?: number;
  maxSpeed?: number;
  minDelay?: number;
  maxDelay?: number;
  starColor?: string;
  trailColor?: string;
  starWidth?: number;
  starHeight?: number;
};

export function ShootingStars({
  className = "",
  minSpeed = 10,
  maxSpeed = 30,
  minDelay = 1200,
  maxDelay = 4200,
  starColor = "#ffffff",
  trailColor = "#ffffff",
  starWidth = 12,
  starHeight = 1,
}: ShootingStarsProps) {
  const [star, setStar] = useState<Star | null>(null);
  const gradient = useId();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const createStar = () => {
      const { x, y, angle } = getRandomStartPoint();
      setStar({
        id: Date.now(),
        x,
        y,
        angle,
        scale: 1,
        speed: Math.random() * (maxSpeed - minSpeed) + minSpeed,
        distance: 0,
      });
      timer = setTimeout(createStar, Math.random() * (maxDelay - minDelay) + minDelay);
    };
    timer = setTimeout(createStar, 0);
    return () => clearTimeout(timer);
  }, [minSpeed, maxSpeed, minDelay, maxDelay]);

  useEffect(() => {
    if (!star) return;
    const frame = requestAnimationFrame(() => {
      setStar((prev) => {
        if (!prev) return null;
        const x = prev.x + prev.speed * Math.cos((prev.angle * Math.PI) / 180);
        const y = prev.y + prev.speed * Math.sin((prev.angle * Math.PI) / 180);
        const distance = prev.distance + prev.speed;
        if (x < -20 || x > window.innerWidth + 20 || y < -20 || y > window.innerHeight + 20) return null;
        return { ...prev, x, y, distance, scale: 1 + distance / 100 };
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [star]);

  return (
    <svg aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}>
      {star && (
        <rect
          key={star.id}
          x={star.x}
          y={star.y}
          width={starWidth * star.scale}
          height={starHeight}
          fill={`url(#${gradient})`}
          transform={`rotate(${star.angle}, ${star.x + (starWidth * star.scale) / 2}, ${star.y + starHeight / 2})`}
        />
      )}
      <defs>
        <linearGradient id={gradient} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: trailColor, stopOpacity: 0 }} />
          <stop offset="100%" style={{ stopColor: starColor, stopOpacity: 1 }} />
        </linearGradient>
      </defs>
    </svg>
  );
}
