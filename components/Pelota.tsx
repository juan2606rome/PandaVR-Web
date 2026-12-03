"use client";

import { motion } from "motion/react";

/** Pelota de ping-pong que se puede arrastrar y rebota al soltarla. Decorativa. */
export default function Pelota({ className = "", tamaño = 56 }: { className?: string; tamaño?: number }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`cursor-grab touch-none active:cursor-grabbing ${className}`}
      style={{ width: tamaño, height: tamaño }}
      drag
      dragSnapToOrigin
      dragElastic={0.25}
      dragTransition={{ bounceStiffness: 500, bounceDamping: 14 }}
      whileHover={{ scale: 1.08 }}
      whileDrag={{ scale: 1.14 }}
    >
      <svg viewBox="0 0 56 56" className="block size-full">
        <circle cx="28" cy="28" r="26" fill="#f28a3c" />
        <circle cx="28" cy="28" r="26" fill="none" stroke="#c9631a" strokeWidth="2" />
        <ellipse cx="19" cy="17" rx="9" ry="6" fill="#ffd2a8" opacity="0.7" transform="rotate(-30 19 17)" />
        <path d="M14 38 Q28 48 42 38" stroke="#c9631a" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
      </svg>
    </motion.div>
  );
}
