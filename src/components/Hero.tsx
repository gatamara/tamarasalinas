"use client";

import { motion, useReducedMotion } from "motion/react";
import { Fragment, useEffect, useState } from "react";
import { Cat } from "@/components/Cat";
import { profile } from "@/data/profile";

// Pseudo-aleatorio determinista: igual en servidor y cliente (sin errores de hidratación)
const rand = (i: number, seed: number) => {
  const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

function useTypewriter(words: string[], speed = 70, pause = 1600) {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0;
    let j = 0;
    let deleting = false;
    let id: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[i];
      if (!deleting) {
        j++;
        setText(word.slice(0, j));
        if (j === word.length) {
          deleting = true;
          id = setTimeout(tick, pause);
          return;
        }
      } else {
        j--;
        setText(word.slice(0, j));
        if (j === 0) {
          deleting = false;
          i = (i + 1) % words.length;
        }
      }
      id = setTimeout(tick, deleting ? speed / 2 : speed);
    };
    id = setTimeout(tick, 900);
    return () => clearTimeout(id);
  }, [words, speed, pause]);
  return text;
}

function useCatLook() {
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [blinking, setBlinking] = useState(false);
  useEffect(() => {
    const onMove = (e: PointerEvent) =>
      setLook({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });
    window.addEventListener("pointermove", onMove);
    const blink = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 160);
    }, 3800);
    return () => {
      window.removeEventListener("pointermove", onMove);
      clearInterval(blink);
    };
  }, []);
  return { look, blinking };
}

export function Hero() {
  const reduce = useReducedMotion();
  const role = useTypewriter(profile.roles);
  const { look, blinking } = useCatLook();
  const words = profile.name.split(" ");

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center py-24">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="font-mono text-sm text-muted"
      >
        <span className="text-pink">&lt;</span>name<span className="text-pink">:</span>
      </motion.p>

      <h1
        aria-label={profile.name}
        className="mt-3 font-display text-6xl font-bold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl"
      >
        {words.map((word, wi) => (
          <Fragment key={wi}>
          <span className="inline-block whitespace-nowrap">
            {word.split("").map((ch, ci) => {
              const i = wi * 10 + ci;
              return (
                <motion.span
                  key={ci}
                  aria-hidden
                  className={`inline-block ${wi > 0 ? "text-gradient" : ""}`}
                  initial={
                    reduce
                      ? false
                      : {
                          opacity: 0,
                          x: (rand(i, 1) - 0.5) * 600,
                          y: (rand(i, 2) - 0.5) * 400,
                          scale: 0.2,
                          filter: "blur(12px)",
                        }
                  }
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" }}
                  transition={{ delay: 0.3 + i * 0.05, type: "spring", stiffness: 70, damping: 14 }}
                  whileHover={reduce ? undefined : { y: -12, color: "#ff5586" }}
                >
                  {ch}
                </motion.span>
              );
            })}
          </span>
          {wi < words.length - 1 && " "}
          </Fragment>
        ))}
      </h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-3 font-mono text-sm text-muted"
      >
        <span className="text-pink">/&gt;</span>
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="mt-8 h-9 font-mono text-xl text-cyan md:text-2xl"
        aria-live="off"
      >
        {role}
        <span className="animate-blink text-pink">▍</span>
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="mt-6 max-w-xl text-lg leading-relaxed text-star/75"
      >
        {profile.summary}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.7 }}
        className="mt-10 flex flex-wrap gap-3"
      >
        <a
          href="#contacto"
          className="rounded-full bg-pink px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgb(255_85_134/0.45)] transition hover:scale-105 hover:shadow-[0_0_45px_rgb(255_85_134/0.7)]"
        >
          Contáctame
        </a>
        {[
          { label: "GitHub", href: profile.links.github },
          { label: "LinkedIn", href: profile.links.linkedin },
        ].map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-full px-6 py-3 text-sm font-semibold transition hover:border-pink hover:text-pink"
          >
            {l.label}
          </a>
        ))}
      </motion.div>

      {/* La gatita que te mira */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, type: "spring" }}
        className="pointer-events-none absolute right-0 bottom-24 hidden w-40 md:block lg:w-56"
      >
        <div className="animate-float">
          <Cat look={look} blinking={blinking} className="drop-shadow-[0_0_25px_rgb(167_139_250/0.35)]" />
        </div>
      </motion.div>

      <motion.a
        href="#origen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 2.2, y: { repeat: Infinity, duration: 2 } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs text-muted"
      >
        scroll ↓
      </motion.a>
    </section>
  );
}
