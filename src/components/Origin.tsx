"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef } from "react";

const BOX = 320;
const CHAR = 6.9; // ancho aprox. de un carácter mono a 11.5px

// Cada célula de la placa termina convertida en una línea de código
const cells = [
  { cx: 86, cy: 96, r: 26, x: 22, code: "export function validar(m) {", color: "#ff5586" },
  { cx: 196, cy: 78, r: 18, x: 42, code: "const r = analizar(m);", color: "#a78bfa" },
  { cx: 228, cy: 168, r: 30, x: 42, code: "if (!r.ok) {", color: "#67e8f9" },
  { cx: 126, cy: 190, r: 22, x: 62, code: 'throw new Error("🧫");', color: "#a78bfa" },
  { cx: 74, cy: 232, r: 16, x: 42, code: "}", color: "#67e8f9" },
  { cx: 182, cy: 252, r: 20, x: 42, code: "return r;", color: "#ff5586" },
  { cx: 250, cy: 240, r: 12, x: 22, code: "}", color: "#a78bfa" },
];

// Tramos del scroll (0 → 1 dentro de la sección)
const LAB_OUT = [0.12, 0.3];
const MORPH = [0.28, 0.58];
const CODE_IN = [0.56, 0.7];
const DEV_IN = [0.5, 0.66];

function Cell({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const c = cells[i];
  const lineY = 50 + i * 34;
  const lineW = c.code.length * CHAR + 10;
  const left = useTransform(progress, MORPH, [c.cx - c.r, c.x - 5]);
  const top = useTransform(progress, MORPH, [c.cy - c.r, lineY - 4]);
  const width = useTransform(progress, MORPH, [c.r * 2, lineW]);
  const height = useTransform(progress, MORPH, [c.r * 2, 22]);
  const radius = useTransform(progress, MORPH, [c.r, 6]);
  // al final la barra queda como un "resaltado" suave detrás del texto
  const bg = useTransform(progress, CODE_IN, [1, 0.16]);
  const glow = useTransform(progress, CODE_IN, [18, 0]);
  const shadow = useMotionTemplate`0 0 ${glow}px ${c.color}`;
  const textOpacity = useTransform(progress, CODE_IN, [0, 1]);
  const textX = useTransform(progress, CODE_IN, [-6, 0]);
  // núcleo de la célula, visible solo en la fase "laboratorio"
  const nucleus = useTransform(progress, [MORPH[0], MORPH[0] + 0.08], [1, 0]);

  return (
    <>
      <motion.div className="absolute" style={{ left, top, width, height, borderRadius: radius, boxShadow: shadow }}>
        <motion.div
          className="absolute inset-0 rounded-[inherit]"
          style={{ backgroundColor: c.color, opacity: bg }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 size-[38%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-space/40"
          style={{ opacity: nucleus }}
        />
      </motion.div>
      <motion.span
        className="pointer-events-none absolute font-mono text-[11.5px] whitespace-pre"
        style={{ left: c.x, top: lineY - 1, opacity: textOpacity, x: textX, color: c.color }}
      >
        {c.code}
      </motion.span>
    </>
  );
}

export function Origin() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Copia del progreso manejada en JS: evita la aceleración nativa de scroll de Motion,
  // que hacía que el texto se desvaneciera al seguir bajando después de la transición.
  const p = useMotionValue(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => p.set(v));
  useEffect(() => {
    p.set(scrollYProgress.get());
  }, [p, scrollYProgress]);

  // Texto: sale uno, entra el otro (sin solaparse)
  const labOpacity = useTransform(p, LAB_OUT, [1, 0]);
  const labY = useTransform(p, LAB_OUT, [0, -40]);
  const labBlurV = useTransform(p, LAB_OUT, [0, 10]);
  const labBlur = useMotionTemplate`blur(${labBlurV}px)`;
  const devOpacity = useTransform(p, DEV_IN, [0, 1]);
  const devY = useTransform(p, DEV_IN, [40, 0]);
  const devBlurV = useTransform(p, DEV_IN, [10, 0]);
  const devBlur = useMotionTemplate`blur(${devBlurV}px)`;

  // Placa de Petri → ventana de editor
  const boxRadius = useTransform(p, MORPH, [BOX / 2, 18]);
  const boxRotate = useTransform(p, MORPH, [-8, 0]);
  const boxScale = useTransform(p, [0, 0.12, MORPH[1]], [0.9, 1, 1]);
  const reticle = useTransform(p, [MORPH[0], MORPH[0] + 0.1], [1, 0]);
  const reticleRotate = useTransform(p, [0, MORPH[0]], [0, 45]);
  const chrome = useTransform(p, [MORPH[1] - 0.06, MORPH[1] + 0.04], [0, 1]);
  const lens = useTransform(p, [0, MORPH[0]], [0.35, 0]);

  // Línea de tiempo
  const timeline = useTransform(p, [0.1, 0.65], ["0%", "100%"]);
  const yearLab = useTransform(p, [0.3, 0.45], [1, 0.35]);
  const yearDev = useTransform(p, [0.4, 0.55], [0.35, 1]);

  return (
    <section id="origen" ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-[100svh] items-center">
        <div className="grid w-full items-center gap-6 md:grid-cols-2 md:gap-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-pink">01 · Origen</p>

            {/* Ambos textos ocupan la misma celda: el alto lo da el más largo */}
            <div className="mt-6 grid">
              <motion.div
                style={{ opacity: labOpacity, y: labY, filter: labBlur }}
                className="col-start-1 row-start-1"
              >
                <h2 className="font-display text-4xl font-bold md:text-5xl">Primero fueron las células.</h2>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-star/70">
                  Tecnóloga médica en urgencia, banco de sangre y microbiología. Turnos, muestras y cero margen
                  de error.
                </p>
              </motion.div>
              <motion.div
                style={{ opacity: devOpacity, y: devY, filter: devBlur }}
                className="col-start-1 row-start-1"
              >
                <h2 className="font-display text-4xl font-bold md:text-5xl">
                  Después, <span className="text-gradient">el código.</span>
                </h2>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-star/70">
                  Cambié el microscopio por el editor, pero me quedé con la obsesión: validar todo antes de darlo
                  por bueno. Ahora son tipos, tests y deploys.
                </p>
              </motion.div>
            </div>

            {/* Línea de tiempo */}
            <div className="mt-10 max-w-md">
              <div className="relative h-px bg-line">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-pink via-violet to-cyan"
                  style={{ width: timeline }}
                />
                <motion.div
                  className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-star shadow-[0_0_12px_white]"
                  style={{ left: timeline }}
                />
              </div>
              <div className="mt-3 flex justify-between font-mono text-xs">
                <motion.span style={{ opacity: yearLab }}>2015 · laboratorio 🧫</motion.span>
                <motion.span style={{ opacity: yearDev }}>2021 · frontend 💻</motion.span>
              </div>
            </div>
          </div>

          <div className="flex origin-top scale-[0.8] justify-center md:scale-100">
            <motion.div
              className="glass relative overflow-hidden"
              style={{ width: BOX, height: BOX, borderRadius: boxRadius, rotate: boxRotate, scale: boxScale }}
            >
              {/* brillo de lente */}
              <motion.div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_30%,rgb(255_255_255/0.25),transparent_55%)]"
                style={{ opacity: lens }}
              />
              {/* retícula de microscopio */}
              <motion.svg
                viewBox="0 0 100 100"
                className="pointer-events-none absolute inset-0 size-full"
                style={{ opacity: reticle, rotate: reticleRotate }}
              >
                <circle cx="50" cy="50" r="30" fill="none" stroke="white" strokeOpacity="0.15" strokeWidth="0.3" />
                <circle cx="50" cy="50" r="44" fill="none" stroke="white" strokeOpacity="0.1" strokeWidth="0.3" />
                <path d="M50 4 V96 M4 50 H96" stroke="white" strokeOpacity="0.15" strokeWidth="0.3" />
                {Array.from({ length: 9 }, (_, k) => (
                  <path key={k} d={`M${14 + k * 9} 48.5 V51.5`} stroke="white" strokeOpacity="0.25" strokeWidth="0.3" />
                ))}
              </motion.svg>

              {/* barra del editor */}
              <motion.div
                style={{ opacity: chrome }}
                className="absolute inset-x-0 top-0 flex h-8 items-center gap-1.5 border-b border-line px-3"
              >
                <span className="size-2.5 rounded-full bg-pink" />
                <span className="size-2.5 rounded-full bg-violet" />
                <span className="size-2.5 rounded-full bg-cyan" />
                <span className="ml-2 font-mono text-[10px] text-muted">validar.ts</span>
              </motion.div>

              {cells.map((_, i) => (
                <Cell key={i} i={i} progress={p} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
