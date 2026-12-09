"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; z: number; r: number; tw: number; pink: boolean };
type Shooting = { x: number; y: number; vx: number; vy: number; life: number };

/** Fondo de estrellas en canvas: parallax con el mouse y el scroll, titileo y estrellas fugaces. */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let stars: Star[] = [];
    let shooting: Shooting | null = null;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let raf = 0;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / 3200);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.9 + 0.1,
        r: Math.random() * 1.3 + 0.2,
        tw: Math.random() * Math.PI * 2,
        pink: Math.random() < 0.08,
      }));
    };

    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / w - 0.5;
      mouse.ty = e.clientY / h - 0.5;
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      const scroll = window.scrollY;

      for (const s of stars) {
        const depth = s.z * s.z;
        let x = s.x - mouse.x * 40 * depth;
        let y = s.y - mouse.y * 40 * depth - scroll * 0.25 * depth;
        x = ((x % w) + w) % w;
        y = ((y % h) + h) % h;
        const alpha = reduce ? 0.8 : 0.45 + 0.55 * Math.abs(Math.sin(t / 1400 + s.tw));
        ctx.beginPath();
        ctx.arc(x, y, s.r * (0.6 + s.z), 0, Math.PI * 2);
        ctx.fillStyle = s.pink ? `rgba(255,85,134,${alpha})` : `rgba(244,241,255,${alpha * s.z})`;
        ctx.fill();
      }

      if (!reduce) {
        if (!shooting && Math.random() < 0.004) {
          shooting = {
            x: Math.random() * w * 0.7 + w * 0.2,
            y: Math.random() * h * 0.4,
            vx: -(6 + Math.random() * 4),
            vy: 3 + Math.random() * 2,
            life: 1,
          };
        }
        if (shooting) {
          const s = shooting;
          const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 12, s.y - s.vy * 12);
          grad.addColorStop(0, `rgba(255,255,255,${s.life})`);
          grad.addColorStop(1, "rgba(255,85,134,0)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * 12, s.y - s.vy * 12);
          ctx.stroke();
          s.x += s.vx;
          s.y += s.vy;
          s.life -= 0.015;
          if (s.life <= 0) shooting = null;
        }
        raf = requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    const redraw = () => draw(0);
    if (reduce) {
      draw(0);
      window.addEventListener("scroll", redraw, { passive: true });
    } else {
      raf = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", redraw);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />;
}
