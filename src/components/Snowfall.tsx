"use client";

import { useEffect, useRef } from "react";

/**
 * Snowfall: a light, seasonal snow effect over the whole site.
 *
 * Also adds the "winter" class to <html>, which turns on the frosted look of cards marked
 * data-frost (see globals.css). Flakes are a mix of small dots and six-armed snowflakes.
 *
 * Only runs in December (by the visitor's own clock), so it switches itself off on
 * 1 January with no redeploy. Skipped for visitors who ask for reduced motion.
 * A single canvas that ignores clicks, with few flakes (fewer on phones), and it
 * pauses while the tab is hidden.
 */
export function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (new Date().getMonth() !== 11) return; // December only
    document.documentElement.classList.add("winter"); // frosted cards (static, so kept for reduced motion)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    canvas.style.display = "block";
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = w < 640 ? 28 : 60;
    const flakes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      // Every third flake is a snowflake shape; the rest are small dots.
      star: i % 3 === 0,
      r: i % 3 === 0 ? 4 + Math.random() * 4 : 1 + Math.random() * 2.2,
      spin: Math.random() * Math.PI,
      spinSpeed: (Math.random() - 0.5) * 0.02,
      speed: 0.3 + Math.random() * 0.7,
      drift: Math.random() * Math.PI * 2,
      alpha: 0.5 + Math.random() * 0.4,
    }));

    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 16.7, 3);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.drift += 0.01 * dt;
        f.spin += f.spinSpeed * dt;
        f.y += f.speed * dt;
        f.x += Math.sin(f.drift) * 0.3 * dt;
        if (f.y > h + 5) {
          f.y = -5;
          f.x = Math.random() * w;
        }
        if (f.x > w + 5) f.x = -5;
        if (f.x < -5) f.x = w + 5;
        // Soft white with a faint grey edge so flakes still show on the light page background.
        ctx.shadowColor = "rgba(90,100,110,0.4)";
        ctx.shadowBlur = 2;
        if (f.star) drawSnowflake(ctx, f.x, f.y, f.r, f.spin, f.alpha);
        else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${f.alpha})`;
          ctx.fill();
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.documentElement.classList.remove("winter");
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] hidden h-full w-full"
    />
  );
}

/** A six-armed snowflake: six spokes, each with a small V of side branches. */
function drawSnowflake(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, spin: number, alpha: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(spin);
  ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
  ctx.lineWidth = Math.max(1, r / 5);
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    ctx.moveTo(0, -r * 0.55);
    ctx.lineTo(-r * 0.3, -r * 0.8);
    ctx.moveTo(0, -r * 0.55);
    ctx.lineTo(r * 0.3, -r * 0.8);
    ctx.rotate(Math.PI / 3);
  }
  ctx.stroke();
  ctx.restore();
}
