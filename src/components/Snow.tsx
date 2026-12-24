"use client";

import { useEffect, useRef } from "react";

// Months (1–12) in which it snows; the effect turns itself off afterwards.
const SNOW_MONTHS = [12, 1, 2];

type Flake = { x: number; y: number; r: number; speed: number; sway: number; phase: number };

const newFlake = (width: number, y: number): Flake => {
  const depth = Math.random(); // larger flakes look closer, so they fall faster
  return {
    x: Math.random() * width,
    y,
    r: 1.2 + depth * 2.3,
    speed: 22 + depth * 38,
    sway: 8 + Math.random() * 16,
    phase: Math.random() * Math.PI * 2,
  };
};

/** Decorative snowfall over the page. Never intercepts clicks. */
export default function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !SNOW_MONTHS.includes(new Date().getMonth() + 1)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(90, Math.round((width * height) / 14000));
      flakes = flakes.filter((flake) => flake.x <= width).slice(0, count);
      while (flakes.length < count) flakes.push(newFlake(width, Math.random() * height));
    };

    const draw = (now: number) => {
      // Cap the step so flakes don't jump after the tab was in the background.
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, width, height);
      // White would vanish on the light paper background, so use a cool blue-grey there.
      ctx.fillStyle = document.body.classList.contains("dark")
        ? "rgba(255, 255, 255, 0.6)"
        : "rgba(112, 142, 176, 0.5)";
      ctx.beginPath();
      flakes.forEach((flake, i) => {
        flake.y += flake.speed * dt;
        if (flake.y > height + 5) flake = flakes[i] = newFlake(width, -5);
        const x = flake.x + Math.sin(now / 1800 + flake.phase) * flake.sway;
        ctx.moveTo(x + flake.r, flake.y);
        ctx.arc(x, flake.y, flake.r, 0, Math.PI * 2);
      });
      ctx.fill();
      frame = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, width, height);
      if (reducedMotion.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    reducedMotion.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      reducedMotion.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={ref} className="snow" aria-hidden="true" />;
}
