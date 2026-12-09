"use client";

import { motion } from "motion/react";
import { Hexagonal } from "@/components/Hexagonal";
import { StranglerFig } from "@/components/StranglerFig";

const principles = [
  { icon: "🎯", title: "El negocio no depende del framework", text: "Dominio y casos de uso en TypeScript puro: se testean sin montar componentes." },
  { icon: "🧭", title: "Vertical slicing", text: "Se organiza por funcionalidad, no por tipo de archivo. Cada módulo es autocontenido." },
  { icon: "✅", title: "Errores como valores", text: "Patrón Result: dominio y aplicación nunca lanzan. El ViewModel decide qué mostrar." },
];

export function Architecture() {
  return (
    <section id="arquitectura" className="py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-3xl"
      >
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-pink">04 · Arquitectura y patrones</p>
        <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
          Frontend con <span className="text-gradient">arquitectura de verdad</span> 🏛️
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-star/70">
          Impulso arquitectura hexagonal (Ports & Adapters) con MVVM en la capa de presentación: el dominio
          queda en el centro y React, Vue o la API son detalles intercambiables.
        </p>
      </motion.div>

      <div className="mt-14">
        <Hexagonal />
      </div>

      <div className="mt-16 grid gap-4 md:grid-cols-3">
        {principles.map((pr, i) => (
          <motion.div
            key={pr.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-3xl p-6"
          >
            <p className="text-2xl">{pr.icon}</p>
            <h3 className="mt-2 font-display text-lg font-bold">{pr.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-star/70">{pr.text}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-24">
        <StranglerFig />
      </div>
    </section>
  );
}
