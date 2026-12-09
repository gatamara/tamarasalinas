"use client";

import Image from "next/image";
import { AnimatePresence, motion, useDragControls } from "motion/react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { legacyProjects, profile, type LegacyProject } from "@/data/profile";

type WinId = string; // id de proyecto, "leeme" o "museo"

const BADGES = [
  "0% IA · 100% console.log",
  "Certificado por Stack Overflow",
  "Funciona en mi máquina™",
  "Debuggeado a las 3 AM",
];

// Posición inicial de cada ventana (determinista)
const spot = (n: number) => ({ left: `${8 + ((n * 17) % 46)}%`, top: 24 + ((n * 53) % 170) });

function W98Window({
  id,
  title,
  icon,
  active,
  order,
  slot,
  areaRef,
  onFocus,
  onClose,
  children,
  width = 340,
}: {
  id: WinId;
  title: string;
  icon: string;
  active: boolean;
  order: number;
  slot: number;
  areaRef: RefObject<HTMLDivElement | null>;
  onFocus: (id: WinId) => void;
  onClose: (id: WinId) => void;
  children: React.ReactNode;
  width?: number;
}) {
  const controls = useDragControls();
  const pos = spot(slot);

  return (
    <motion.div
      drag
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      dragConstraints={areaRef}
      dragElastic={0.05}
      onPointerDown={() => onFocus(id)}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.6 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="w98 absolute p-[3px] shadow-[6px_6px_0_rgb(0_0_0/0.35)]"
      style={{ ...pos, width: `min(${width}px, 88%)`, zIndex: active ? 30 : 10 + order }}
      role="dialog"
      aria-label={title}
    >
      <div
        onPointerDown={(e) => controls.start(e)}
        className={`${active ? "w98-title" : "w98-title-inactive"} flex cursor-grab touch-none items-center justify-between px-1.5 py-0.5 select-none active:cursor-grabbing`}
      >
        <span className="truncate font-retro text-lg leading-none">
          {icon} {title}
        </span>
        <div className="flex gap-0.5">
          <button aria-label="Minimizar" onClick={() => onClose(id)} className="w98-btn grid size-5 place-items-center font-retro text-sm leading-none">
            _
          </button>
          <button aria-label="Cerrar" onClick={() => onClose(id)} className="w98-btn grid size-5 place-items-center font-retro text-sm leading-none">
            ×
          </button>
        </div>
      </div>
      <div className="p-2">{children}</div>
    </motion.div>
  );
}

function ProjectBody({ p }: { p: LegacyProject }) {
  return (
    <div className="font-retro text-lg leading-tight">
      <div className="w98-inset overflow-hidden">
        <Image src={p.img} alt={`Captura de ${p.title}`} width={350} height={350} className="h-40 w-full object-cover object-top" />
      </div>
      <p className="mt-2">{p.description}</p>
      <p className="mt-1 text-[#000080]">{p.tech.join(" · ")}</p>
      <div className="mt-2 flex gap-2">
        {p.demo && (
          <a href={p.demo} target="_blank" rel="noopener noreferrer" className="w98-btn px-3 py-0.5">
            ▶ Abrir
          </a>
        )}
        {p.repo && (
          <a href={p.repo} target="_blank" rel="noopener noreferrer" className="w98-btn px-3 py-0.5">
            {"</>"} Código
          </a>
        )}
      </div>
    </div>
  );
}

function Clock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = () => new Date().toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" });
    setNow(fmt());
    const id = setInterval(() => setNow(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return <span>{now ?? "--:--"}</span>;
}

function StackOverflowTabs() {
  const [n, setN] = useState(3);
  useEffect(() => {
    const id = setInterval(() => setN((v) => (v >= 99 ? 99 : v + 1)), 1800);
    return () => clearInterval(id);
  }, []);
  return (
    <span title="Pestañas de Stack Overflow abiertas">
      🗂️ SO: {n >= 99 ? "99+" : n}
    </span>
  );
}

export function PreAI() {
  const areaRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<WinId[]>(["leeme", "memory", "pokedex"]);
  const [active, setActive] = useState<WinId>("leeme");

  const focus = (id: WinId) => {
    setActive(id);
    setOpen((o) => [...o.filter((x) => x !== id), id]);
  };
  const close = (id: WinId) => setOpen((o) => o.filter((x) => x !== id));
  const openWin = (id: WinId) => {
    if (!open.includes(id)) setOpen((o) => [...o, id]);
    focus(id);
  };

  const icons: { id: WinId; label: string; icon: string }[] = [
    { id: "leeme", label: "LEEME.txt", icon: "📄" },
    { id: "museo", label: "Mi PC", icon: "🖥️" },
    ...legacyProjects.map((p) => ({ id: p.id, label: p.file, icon: p.icon })),
  ];

  const windowFor = (id: WinId, order: number) => {
    const slot = Math.max(0, icons.findIndex((ic) => ic.id === id));
    const common = { id, order, slot, areaRef, active: active === id, onFocus: focus, onClose: close };
    if (id === "leeme") {
      return (
        <W98Window key={id} {...common} title="LEEME.txt - Bloc de notas" icon="📄" width={380}>
          <div className="w98-inset p-2 font-retro text-xl leading-tight">
            <p>Estos proyectos fueron hechos a mano, antes de la IA.</p>
            <p className="mt-2">Sin copilotos. Sin agentes. Solo documentación, Stack Overflow y fe.</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {BADGES.map((b) => (
                <span key={b} className="border border-[#000080] bg-[#ffffe1] px-1.5 text-base">
                  {b}
                </span>
              ))}
            </div>
            <p className="mt-3 text-base text-[#555]">Tip: arrastra las ventanas desde la barra azul.</p>
          </div>
        </W98Window>
      );
    }
    if (id === "museo") {
      return (
        <W98Window key={id} {...common} title="Mi PC" icon="🖥️">
          <div className="font-retro text-lg leading-tight">
            <p>Mi portafolio de 2023 sigue en exhibición, como pieza de museo.</p>
            <a href={profile.links.oldPortfolio} target="_blank" rel="noopener noreferrer" className="w98-btn mt-3 inline-block px-3 py-0.5">
              🏛️ Visitar el museo
            </a>
          </div>
        </W98Window>
      );
    }
    const p = legacyProjects.find((x) => x.id === id);
    if (!p) return null;
    return (
      <W98Window key={id} {...common} title={p.title} icon={p.icon}>
        <ProjectBody p={p} />
      </W98Window>
    );
  };

  return (
    <section id="pre-ia" className="py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-2xl"
      >
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-pink">02 · Era pre-IA · 2021–2024</p>
        <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
          Cuando no existía la IA 🦖
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-star/70">
          Así aprendí: a mano, proyecto por proyecto. Abre los programas del escritorio.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92, rotateX: 12 }}
        whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ type: "spring", stiffness: 60, damping: 16 }}
        style={{ transformPerspective: 1200 }}
        className="mt-10 rounded-2xl border-[10px] border-[#d6d2c4] bg-[#d6d2c4] shadow-[0_30px_80px_rgb(0_0_0/0.6)]"
      >
        {/* Pantalla */}
        <div className="crt relative overflow-hidden rounded-lg bg-[#008080]">
          <div ref={areaRef} className="relative h-[640px] md:h-[600px]">
            {/* Íconos del escritorio */}
            <ul className="absolute inset-y-0 left-0 z-0 grid w-full auto-rows-min grid-cols-4 gap-1 p-2 sm:w-auto sm:grid-flow-col sm:grid-cols-none sm:grid-rows-7">
              {icons.map((ic) => (
                <li key={ic.id}>
                  <button
                    onClick={() => openWin(ic.id)}
                    className="group flex w-20 flex-col items-center gap-0.5 p-1 text-center font-retro text-base leading-none text-white focus:outline-none"
                  >
                    <span className="text-3xl drop-shadow-[1px_1px_0_rgb(0_0_0/0.5)]">{ic.icon}</span>
                    <span className="break-all px-0.5 group-focus:bg-[#000080] group-focus:outline group-focus:outline-1 group-focus:outline-dotted group-focus:outline-white">
                      {ic.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <AnimatePresence>{open.map((id, order) => windowFor(id, order))}</AnimatePresence>
          </div>

          {/* Barra de tareas */}
          <div className="w98 relative z-40 flex items-center gap-1 p-1 font-retro text-base">
            <button
              onClick={() => openWin("leeme")}
              className="w98-btn flex items-center gap-1 px-2 font-bold"
            >
              🐱 Inicio
            </button>
            <div className="flex flex-1 gap-1 overflow-x-auto">
              {icons
                .filter((ic) => open.includes(ic.id))
                .map((ic) => (
                  <button
                    key={ic.id}
                    onClick={() => focus(ic.id)}
                    className={`w98-btn max-w-36 shrink-0 truncate px-2 ${active === ic.id ? "bg-[#dcdcdc]" : ""}`}
                  >
                    {ic.icon} {ic.label}
                  </button>
                ))}
            </div>
            <div className="w98-inset hidden gap-3 bg-transparent px-2 sm:flex">
              <StackOverflowTabs />
              <Clock />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
