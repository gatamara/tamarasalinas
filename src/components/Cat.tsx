"use client";

import { motion } from "motion/react";

type Props = {
  /** Dirección de la mirada, de -1 a 1 en cada eje */
  look?: { x: number; y: number };
  blinking?: boolean;
  happy?: boolean;
  className?: string;
};

/** Gatita negra original de gatamara. Los ojos miran hacia `look`. */
export function Cat({ look = { x: 0, y: 0 }, blinking = false, happy = false, className }: Props) {
  const px = look.x * 5;
  const py = look.y * 4;

  return (
    <svg viewBox="0 0 120 110" className={className} aria-hidden>
      {/* orejas */}
      <path d="M18 48 L22 6 L50 30 Z" fill="#14121c" />
      <path d="M102 48 L98 6 L70 30 Z" fill="#14121c" />
      <path d="M25 38 L27 16 L42 29 Z" fill="#ff5586" opacity="0.8" />
      <path d="M95 38 L93 16 L78 29 Z" fill="#ff5586" opacity="0.8" />
      {/* cabeza */}
      <ellipse cx="60" cy="62" rx="46" ry="40" fill="#14121c" />
      {/* ojos */}
      {[40, 80].map((cx) =>
        happy ? (
          <path
            key={cx}
            d={`M${cx - 9} ${60} Q${cx} ${50} ${cx + 9} ${60}`}
            stroke="#67e8f9"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
        ) : (
          <g key={cx}>
            <motion.ellipse
              cx={cx}
              cy={58}
              rx={11}
              fill="#d9f99d"
              initial={{ ry: 12 }}
              animate={{ ry: blinking ? 1 : 12 }}
              transition={{ duration: 0.12 }}
            />
            {!blinking && (
              <motion.ellipse
                cx={cx}
                cy={58}
                rx={3.5}
                ry={9}
                fill="#07060d"
                animate={{ x: px, y: py }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              />
            )}
          </g>
        ),
      )}
      {/* nariz y boca */}
      <path d="M56 74 L64 74 L60 79 Z" fill="#ff5586" />
      <path d="M60 79 Q55 85 50 82 M60 79 Q65 85 70 82" stroke="#3a3650" strokeWidth="2" fill="none" />
      {/* bigotes */}
      <path
        d="M14 70 L38 74 M14 80 L38 78 M106 70 L82 74 M106 80 L82 78"
        stroke="#3a3650"
        strokeWidth="1.5"
      />
    </svg>
  );
}
