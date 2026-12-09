"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

type Layer = "presentation" | "application" | "domain" | "infrastructure";

const layers: Record<
  Layer,
  { name: string; tag: string; color: string; points: string[]; files: string[] }
> = {
  presentation: {
    name: "Presentación",
    tag: "MVVM · adapter driving",
    color: "#67e8f9",
    points: [
      "La View es pasiva: solo renderiza lo que le entrega su ViewModel.",
      "El ViewModel es el único que ejecuta casos de uso y hace unwrap del Result.",
      "Screen Mapper → Presentation Models; Form Mapper → Props de dominio.",
      "El estado de servidor (Pinia Colada / TanStack Query) vive solo en el ViewModel.",
    ],
    files: [
      "screens/users/user-profile/",
      "  UserProfileScreen.vue",
      "  useUserProfileViewModel.ts",
      "  user-profile-screen.mapper.ts",
    ],
  },
  application: {
    name: "Aplicación",
    tag: "casos de uso",
    color: "#a78bfa",
    points: [
      "Un caso de uso por acción: UserFinder, UserCreator, UserUpdater.",
      "Todos extienden UseCase<I, O> y devuelven Result<T>: nunca lanzan.",
      "Orquestan el dominio a través de ports; no conocen HTTP ni el framework.",
    ],
    files: ["modules/user/application/", "  user-finder/", "    user-finder.use-case.ts", "    user-finder.use-case.spec.ts"],
  },
  domain: {
    name: "Dominio",
    tag: "el corazón",
    color: "#ff5586",
    points: [
      "Entidades, value objects y excepciones de dominio.",
      "Ports: interfaces que el dominio necesita (UserRepository).",
      "Cero dependencias de framework: se testea con TypeScript puro.",
    ],
    files: [
      "modules/user/domain/",
      "  user.entity.ts",
      "  user-email.value-object.ts",
      "  ports/user.repository.ts",
      "  user-not-found.exception.ts",
    ],
  },
  infrastructure: {
    name: "Infraestructura",
    tag: "adapters driven",
    color: "#4ade80",
    points: [
      "Adapters que implementan los ports: HttpUserRepository.",
      "Mappers DTO → entidad: la API puede cambiar sin tocar el dominio.",
      "Todo error HTTP se convierte en Result.err con una excepción de dominio.",
    ],
    files: ["modules/user/infrastructure/", "  http-user.repository.ts", "  user.mapper.ts", "  user.record.ts"],
  },
};

// Recorrido de un request por la arquitectura
const steps: { x: number; y: number; layer: Layer; text: string }[] = [
  { x: 92, y: 120, layer: "presentation", text: "La View emite un evento: «ver perfil»." },
  { x: 92, y: 300, layer: "presentation", text: "El ViewModel arma los Props y ejecuta el caso de uso." },
  { x: 222, y: 210, layer: "application", text: "UserFinder aplica la lógica de la aplicación." },
  { x: 300, y: 210, layer: "domain", text: "Depende del port UserRepository, no de HTTP." },
  { x: 508, y: 120, layer: "infrastructure", text: "HttpUserRepository implementa el port y llama a la API." },
  { x: 508, y: 300, layer: "infrastructure", text: "Mapea el DTO → entidad User (o error → Result.err)." },
  { x: 378, y: 210, layer: "application", text: "El caso de uso devuelve Result.ok(user). Sin throw." },
  { x: 92, y: 300, layer: "presentation", text: "El ViewModel hace unwrap y lo mapea a un Presentation Model." },
  { x: 92, y: 120, layer: "presentation", text: "La View renderiza. ✓" },
];

const hex = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

export function Hexagonal() {
  const [selected, setSelected] = useState<Layer>("domain");
  const [step, setStep] = useState(-1);
  const playing = step >= 0 && step < steps.length;

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setStep((s) => (s + 1 < steps.length ? s + 1 : steps.length)), 1300);
    return () => clearTimeout(id);
  }, [step, playing]);

  useEffect(() => {
    if (playing) setSelected(steps[step].layer);
  }, [step, playing]);

  const active = (l: Layer) => selected === l;
  const L = layers[selected];
  const dot = steps[Math.min(Math.max(step, 0), steps.length - 1)];

  const layerProps = (l: Layer) => ({
    onClick: () => {
      setStep(-1);
      setSelected(l);
    },
    className: "cursor-pointer outline-none",
    role: "button" as const,
    tabIndex: 0,
    "aria-label": layers[l].name,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") setSelected(l);
    },
  });

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <svg viewBox="0 0 600 420" className="w-full" role="img" aria-label="Diagrama de arquitectura hexagonal">
          {/* conexiones */}
          <path d="M150 210 H170 M430 210 H450" stroke="white" strokeOpacity="0.25" strokeDasharray="4 4" />

          {/* Presentación (driving) */}
          <g {...layerProps("presentation")}>
            <motion.rect
              x="20" y="60" width="144" height="300" rx="20"
              fill={layers.presentation.color}
              animate={{ fillOpacity: active("presentation") ? 0.18 : 0.06, strokeOpacity: active("presentation") ? 1 : 0.35 }}
              stroke={layers.presentation.color}
            />
            <rect x="40" y="92" width="104" height="56" rx="12" fill="#07060d" fillOpacity="0.6" />
            <text x="92" y="117" textAnchor="middle" className="fill-star font-mono text-[13px]">View</text>
            <text x="92" y="135" textAnchor="middle" className="fill-muted font-mono text-[10px]">pasiva</text>
            <rect x="40" y="272" width="104" height="56" rx="12" fill="#07060d" fillOpacity="0.6" />
            <text x="92" y="297" textAnchor="middle" className="fill-star font-mono text-[13px]">ViewModel</text>
            <text x="92" y="315" textAnchor="middle" className="fill-muted font-mono text-[10px]">unwrap Result</text>
            <path d="M92 150 V268" stroke={layers.presentation.color} strokeOpacity="0.5" strokeDasharray="3 4" />
            <text x="92" y="215" textAnchor="middle" className="fill-cyan font-mono text-[11px] font-bold">MVVM</text>
          </g>

          {/* Aplicación */}
          <g {...layerProps("application")}>
            <motion.polygon
              points={hex(300, 210, 132)}
              fill={layers.application.color}
              stroke={layers.application.color}
              animate={{ fillOpacity: active("application") ? 0.2 : 0.07, strokeOpacity: active("application") ? 1 : 0.4 }}
            />
            <text x="300" y="104" textAnchor="middle" className="fill-violet font-mono text-[12px]">application</text>
            <text x="300" y="330" textAnchor="middle" className="fill-star/70 font-mono text-[11px]">UserFinder</text>
          </g>

          {/* Dominio */}
          <g {...layerProps("domain")}>
            <motion.polygon
              points={hex(300, 210, 70)}
              fill={layers.domain.color}
              stroke={layers.domain.color}
              animate={{ fillOpacity: active("domain") ? 0.3 : 0.12, strokeOpacity: active("domain") ? 1 : 0.5 }}
            />
            <text x="300" y="206" textAnchor="middle" className="fill-star font-display text-[15px] font-bold">domain</text>
            <text x="300" y="224" textAnchor="middle" className="fill-star/70 font-mono text-[10px]">User · ports</text>
          </g>

          {/* Infraestructura (driven) */}
          <g {...layerProps("infrastructure")}>
            <motion.rect
              x="436" y="60" width="144" height="300" rx="20"
              fill={layers.infrastructure.color}
              stroke={layers.infrastructure.color}
              animate={{ fillOpacity: active("infrastructure") ? 0.16 : 0.05, strokeOpacity: active("infrastructure") ? 1 : 0.35 }}
            />
            <rect x="452" y="92" width="112" height="56" rx="12" fill="#07060d" fillOpacity="0.6" />
            <text x="508" y="117" textAnchor="middle" className="fill-star font-mono text-[12px]">HttpUser</text>
            <text x="508" y="133" textAnchor="middle" className="fill-star font-mono text-[12px]">Repository</text>
            <rect x="452" y="272" width="112" height="56" rx="12" fill="#07060d" fillOpacity="0.6" />
            <text x="508" y="297" textAnchor="middle" className="fill-star font-mono text-[12px]">API · DTO</text>
            <text x="508" y="315" textAnchor="middle" className="fill-muted font-mono text-[10px]">mapper → User</text>
            <path d="M508 150 V268" stroke={layers.infrastructure.color} strokeOpacity="0.5" strokeDasharray="3 4" />
          </g>

          {/* regla de dependencia */}
          <text x="300" y="398" textAnchor="middle" className="fill-muted font-mono text-[11px]">
            → todas las dependencias apuntan hacia el dominio ←
          </text>

          {/* punto que recorre el flujo */}
          {step >= 0 && (
            <motion.circle
              r="9"
              fill="#fff"
              initial={{ cx: steps[0].x, cy: steps[0].y, opacity: 0 }}
              animate={{ cx: dot.x, cy: dot.y, opacity: step >= steps.length ? 0 : 1 }}
              transition={{ type: "spring", stiffness: 70, damping: 14 }}
              style={{ filter: "drop-shadow(0 0 10px white)" }}
            />
          )}
        </svg>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            onClick={() => setStep(0)}
            disabled={playing}
            className="rounded-full bg-pink px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_25px_rgb(255_85_134/0.4)] transition hover:scale-105 disabled:opacity-60"
          >
            {playing ? "Recorriendo…" : "▶ Ver el viaje de un request"}
          </button>
          <p className="min-h-6 font-mono text-sm text-star/80" aria-live="polite">
            {playing ? `${step + 1}/${steps.length} · ${steps[step].text}` : "Toca una capa para explorarla."}
          </p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selected}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
          className="glass rounded-3xl p-6"
          style={{ borderColor: `${L.color}55` }}
        >
          <p className="font-mono text-xs uppercase tracking-widest" style={{ color: L.color }}>
            {L.tag}
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold">{L.name}</h3>
          <ul className="mt-4 space-y-2.5">
            {L.points.map((pt) => (
              <li key={pt} className="flex gap-2 leading-relaxed text-star/80">
                <span style={{ color: L.color }}>◆</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <pre className="mt-5 overflow-x-auto rounded-xl border border-line bg-[#0d0b16] p-4 font-mono text-[12px] leading-relaxed text-muted">
            {L.files.join("\n")}
          </pre>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
