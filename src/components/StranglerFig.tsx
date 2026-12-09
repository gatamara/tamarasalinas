"use client";

import { motion, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { useSectionProgress } from "@/lib/useSectionProgress";

const modules = [
  "login",
  "usuarios",
  "permisos",
  "dashboard",
  "reportes",
  "ajustes",
  "búsqueda",
  "notificaciones",
  "exportar",
];

// Orden en que se migra cada módulo (índices de `modules`)
const order = [0, 3, 1, 4, 2, 6, 5, 7, 8];
const START = 0.12;
const END = 0.82;
const threshold = (i: number) => START + (order.indexOf(i) / modules.length) * (END - START);

const phases = [
  {
    until: 0.2,
    title: "Un monolito que no se puede apagar.",
    text: "Reescribir todo de una vez (big bang) es caro y riesgoso. El producto tiene que seguir funcionando.",
  },
  {
    until: 0.55,
    title: "Lo nuevo crece alrededor de lo viejo.",
    text: "Como la higuera estranguladora: un host enruta cada pantalla. Lo migrado va a un micro-frontend; lo demás sigue en el monolito.",
  },
  {
    until: 0.85,
    title: "Módulo a módulo, sin detener nada.",
    text: "Cada remote se construye con arquitectura hexagonal, se despliega solo y convive con el legacy mientras dure la migración.",
  },
  {
    until: 1.01,
    title: "El monolito desaparece.",
    text: "Sin big bang: el reemplazo fue gradual, medible y reversible en cada paso.",
  },
];

function Tile({ i, p }: { i: number; p: MotionValue<number> }) {
  const t = threshold(i);
  const f = useTransform(p, [t, t + 0.05], [0, 1]);
  const legacy = useTransform(f, [0, 1], [1, 0]);
  const scale = useTransform(f, [0, 0.5, 1], [1, 1.12, 1]);
  const rotateY = useTransform(f, [0, 1], [0, 360]);

  return (
    <motion.div style={{ scale, rotateY }} className="relative aspect-[4/3] rounded-xl">
      {/* legacy */}
      <motion.div
        style={{ opacity: legacy }}
        className="absolute inset-0 grid place-items-center rounded-xl border border-white/10 bg-[#2a2833] font-mono text-[11px] text-white/45 sm:text-xs"
      >
        {modules[i]}
      </motion.div>
      {/* micro-frontend */}
      <motion.div
        style={{ opacity: f }}
        className="absolute inset-0 grid place-items-center rounded-xl border border-emerald-300/60 bg-emerald-400/15 text-center shadow-[0_0_24px_rgb(74_222_128/0.35)]"
      >
        <div>
          <p className="font-mono text-[9px] text-emerald-300 sm:text-[10px]">remote</p>
          <p className="font-mono text-[11px] text-star sm:text-xs">{modules[i]}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function StranglerFig() {
  const ref = useRef<HTMLDivElement>(null);
  const p = useSectionProgress(ref);
  const [phase, setPhase] = useState(0);
  const [pct, setPct] = useState(0);

  useMotionValueEvent(p, "change", (v) => {
    setPhase(phases.findIndex((ph) => v < ph.until));
    const migrated = modules.filter((_, i) => v >= threshold(i) + 0.025).length;
    setPct(Math.round((migrated / modules.length) * 100));
  });

  const vine = useTransform(p, [0.08, END + 0.04], [0, 1]);
  const monolithOpacity = useTransform(p, [END, END + 0.08], [1, 0]);
  const hostOpacity = useTransform(p, [END, END + 0.08], [0, 1]);
  const ph = phases[Math.max(phase, 0)];

  return (
    <div ref={ref} className="relative h-[320vh]">
      <div className="sticky top-0 flex h-[100svh] items-center">
        <div className="grid w-full items-center gap-8 md:grid-cols-[1fr_1.1fr] md:gap-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-300">Patrón Strangler Fig</p>
            <div className="relative mt-3 min-h-52">
              <motion.div
                key={phase}
                initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.35 }}
              >
                <h3 className="font-display text-3xl font-bold md:text-4xl">{ph.title}</h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-star/70">{ph.text}</p>
              </motion.div>
            </div>
            <div className="mt-4 max-w-md">
              <div className="flex justify-between font-mono text-xs text-muted">
                <span>migración</span>
                <span className="text-emerald-300">{pct}%</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan transition-[width] duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md p-6">
            {/* enredadera */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full overflow-visible">
              <motion.path
                d="M2 100 C 2 70, 6 40, 2 20 S 10 0, 30 2 S 60 6, 75 2 S 100 6, 98 25 S 94 55, 98 75 S 90 100, 70 98 S 40 94, 25 98"
                fill="none"
                stroke="#4ade80"
                strokeWidth="1.2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                style={{ pathLength: vine, filter: "drop-shadow(0 0 4px rgb(74 222 128 / 0.8))" }}
              />
            </svg>

            <div className="relative rounded-3xl border border-line bg-white/[0.03] p-4">
              <div className="mb-3 flex items-center justify-between font-mono text-xs">
                <motion.span style={{ opacity: monolithOpacity }} className="text-white/50">
                  monolito.legacy
                </motion.span>
                <motion.span style={{ opacity: hostOpacity }} className="text-emerald-300">
                  host + micro-frontends ✓
                </motion.span>
              </div>
              <div className="grid grid-cols-3 gap-2.5" style={{ perspective: 800 }}>
                {modules.map((_, i) => (
                  <Tile key={i} i={i} p={p} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
