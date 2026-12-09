"use client";

import { motion } from "motion/react";

type Line = { kind: "cmd" | "ok" | "info"; text: string };

// Flujo ilustrativo: spec → agente → PR
const lines: Line[] = [
  { kind: "cmd", text: 'openspec proposal "nuevo remote"' },
  { kind: "ok", text: "spec creada · tareas trazables a Jira y Figma" },
  { kind: "cmd", text: "claude /create-remote mi-modulo" },
  { kind: "info", text: "leyendo skills: arquitectura-hexagonal, screen-contract…" },
  { kind: "ok", text: "remote generado · contrato host ↔ remote listo" },
  { kind: "cmd", text: "pnpm turbo test" },
  { kind: "ok", text: "tests en verde" },
  { kind: "cmd", text: "openspec archive" },
  { kind: "ok", text: "change archivado · la spec queda como documentación viva" },
];

const color = { cmd: "text-star", ok: "text-emerald-300", info: "text-muted" } as const;
const prefix = { cmd: "❯", ok: "✓", info: "…" } as const;

export function AIEra() {
  return (
    <section id="ia" className="py-24 md:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-pink">05 · Era con IA</p>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
            Ahora trabajo <span className="text-gradient">con agentes</span> 🤖
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-star/70">
            Spec-Driven Development con OpenSpec: primero se escribe la especificación, después los agentes
            ejecutan con skills que diseñé para nuestra arquitectura.
          </p>
          <div className="mt-8 space-y-3 font-mono text-sm">
            <p className="glass rounded-xl px-4 py-3">
              <span className="text-muted">antes:</span> 4 horas en Stack Overflow
            </p>
            <p className="glass rounded-xl border-pink/40 px-4 py-3">
              <span className="text-pink">ahora:</span> 4 horas escribiendo la spec perfecta
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, rotateY: -15, x: 40 }}
          whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 60, damping: 16 }}
          style={{ transformPerspective: 1200 }}
          className="overflow-hidden rounded-2xl border border-line bg-[#0d0b16]/90 shadow-[0_0_80px_rgb(167_139_250/0.2)]"
        >
          <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
            <span className="size-3 rounded-full bg-pink" />
            <span className="size-3 rounded-full bg-violet" />
            <span className="size-3 rounded-full bg-cyan" />
            <span className="ml-3 font-mono text-xs text-muted">~/monorepo — zsh</span>
          </div>
          <motion.ol
            className="space-y-2 p-5 font-mono text-[13px] leading-relaxed"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={{ show: { transition: { staggerChildren: 0.45, delayChildren: 0.5 } } }}
          >
            {lines.map((l, i) => (
              <motion.li
                key={i}
                variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0 } }}
                className={`flex gap-2 ${color[l.kind]}`}
              >
                <span className={l.kind === "cmd" ? "text-pink" : ""}>{prefix[l.kind]}</span>
                <span>{l.text}</span>
              </motion.li>
            ))}
            <motion.li variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} className="flex gap-2">
              <span className="text-pink">❯</span>
              <span className="animate-blink">▍</span>
            </motion.li>
          </motion.ol>
          <p className="border-t border-line px-5 py-2 font-mono text-[10px] text-muted">
            * flujo ilustrativo de cómo trabajo
          </p>
        </motion.div>
      </div>
    </section>
  );
}
