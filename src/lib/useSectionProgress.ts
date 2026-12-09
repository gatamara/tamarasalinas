"use client";

import { useMotionValue, useMotionValueEvent, useScroll, type MotionValue } from "motion/react";
import { useEffect, type RefObject } from "react";

/**
 * Progreso de scroll (0 → 1) de una sección con contenido sticky.
 * Se copia a un MotionValue propio para que Motion no use la aceleración
 * nativa de scroll (que desincroniza opacidades y filtros).
 */
export function useSectionProgress(ref: RefObject<HTMLElement | null>): MotionValue<number> {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useMotionValue(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => p.set(v));
  useEffect(() => {
    p.set(scrollYProgress.get());
  }, [p, scrollYProgress]);
  return p;
}
