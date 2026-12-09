"use client";

import { motion, useScroll, useSpring } from "motion/react";

const items = [
  { href: "#origen", label: "Origen" },
  { href: "#pre-ia", label: "Pre-IA" },
  { href: "#actual", label: "Hoy" },
  { href: "#arquitectura", label: "Arquitectura" },
  { href: "#ia", label: "IA" },
  { href: "#contacto", label: "Contacto" },
];

export function Nav() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        style={{ scaleX: progress }}
        className="h-0.5 origin-left bg-gradient-to-r from-pink via-violet to-cyan"
      />
      <nav className="mx-auto mt-3 flex w-[min(92%,64rem)] items-center justify-between rounded-full border border-line bg-space/60 px-5 py-2.5 backdrop-blur-md">
        <a href="#" className="font-display font-bold tracking-tight">
          gatamara<span className="text-pink">.</span>
        </a>
        <ul className="flex gap-4 font-mono text-xs text-muted sm:gap-5">
          {items.map((item) => (
            <li key={item.href} className={item.href === "#contacto" ? "" : "hidden sm:block"}>
              <a href={item.href} className="transition-colors hover:text-pink">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
