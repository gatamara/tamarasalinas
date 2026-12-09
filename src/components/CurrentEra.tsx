"use client";

import { motion } from "motion/react";
import { current } from "@/data/profile";

// Desde dónde "vuela" cada remote antes de acoplarse al host
const from = [
  { x: -260, y: -120, rotate: -25 },
  { x: 260, y: -140, rotate: 20 },
  { x: -240, y: 160, rotate: 15 },
  { x: 250, y: 150, rotate: -18 },
];

function FederationDiagram() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      {/* órbita del host */}
      <motion.div
        className="absolute inset-[12%] rounded-full border border-dashed border-violet/30"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
      />
      {/* host */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        className="absolute inset-[34%] grid place-items-center rounded-3xl border border-pink/50 bg-pink/10 text-center shadow-[0_0_60px_rgb(255_85_134/0.35)]"
      >
        <div>
          <p className="font-display text-lg font-bold">host</p>
          <p className="font-mono text-[10px] text-muted">shell</p>
        </div>
      </motion.div>
      {/* remotes acoplándose */}
      {current.remotes.map((name, i) => {
        const pos = [
          "left-[2%] top-[6%]",
          "right-[2%] top-[6%]",
          "left-[2%] bottom-[6%]",
          "right-[2%] bottom-[6%]",
        ][i];
        return (
          <motion.div
            key={name}
            initial={{ ...from[i], opacity: 0 }}
            whileInView={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ delay: 0.4 + i * 0.25, type: "spring", stiffness: 60, damping: 12 }}
            whileHover={{ scale: 1.08 }}
            className={`glass absolute ${pos} w-[30%] rounded-2xl p-3 text-center`}
          >
            <p className="font-mono text-xs text-cyan">remote</p>
            <p className="font-display text-sm font-bold">{name}</p>
          </motion.div>
        );
      })}
      {/* conexiones */}
      <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 -z-10 size-full">
        {[
          [20, 20],
          [80, 20],
          [20, 80],
          [80, 80],
        ].map(([x, y], i) => (
          <motion.line
            key={i}
            x1={x}
            y1={y}
            x2={50}
            y2={50}
            stroke="#a78bfa"
            strokeWidth={0.4}
            strokeDasharray="2 2"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.7 }}
            viewport={{ once: true }}
            transition={{ delay: 1 + i * 0.25, duration: 0.6 }}
          />
        ))}
      </svg>
    </div>
  );
}

export function CurrentEra() {
  return (
    <section id="actual" className="py-24 md:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-pink">03 · Era actual · 2025–hoy</p>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
            Arquitectura <span className="text-gradient">a escala</span> 🚀
          </h2>
          <p className="mt-2 font-mono text-sm text-muted">
            {current.role} · {current.company} · {current.period}
          </p>
          <p className="mt-5 text-lg leading-relaxed text-star/70">{current.summary}</p>
          <p className="mt-4 text-star/70">
            Así funciona un monolito migrando a micro-frontends: cada <span className="text-cyan">remote</span> se
            despliega solo y se acopla al <span className="text-pink">host</span> en tiempo de ejecución con Module
            Federation.
          </p>
        </motion.div>
        <FederationDiagram />
      </div>

      <div className="mt-16 grid gap-4 sm:grid-cols-2">
        {current.highlights.map((h, i) => (
          <motion.article
            key={h.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="glass group relative overflow-hidden rounded-3xl p-6"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 size-48 rounded-full bg-pink/0 blur-3xl transition-colors duration-500 group-hover:bg-pink/25" />
            <p className="text-3xl">{h.icon}</p>
            <h3 className="mt-3 font-display text-xl font-bold">{h.title}</h3>
            <p className="mt-2 leading-relaxed text-star/70">{h.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
