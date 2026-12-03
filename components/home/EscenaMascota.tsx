"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import Mascota from "../Mascota";
import Bola, { type ColorBola } from "../Bola";

/**
 * Cómo poner la imagen final de la mascota:
 *  1. Copia el PNG/SVG/WebP (fondo transparente) a /public/mascota/hero.png.
 *  2. Cambia ARTE_MASCOTA por "/mascota/hero.png".
 * El efecto de inclinación 3D y el paralaje van sobre el contenedor y sus capas (translateZ),
 * no sobre el dibujo, así que siguen funcionando con cualquier imagen. Solo los ojos que
 * siguen al puntero son propios del SVG de relleno.
 */
const ARTE_MASCOTA: string | undefined = undefined;

const INCLINACION_MAX = { x: 12, y: 18 }; // grados
const ALCANCE = 520; // px de distancia al centro con los que se llega a la inclinación máxima

const limitar = (n: number) => Math.max(-1, Math.min(1, n));

function Orbita({ color, tamaño, arriba, desfase }: { color: ColorBola; tamaño: number; arriba: string; desfase: number }) {
  return (
    <div className="orbita-x absolute left-1/2" style={{ top: arriba, animationDelay: `${desfase}s`, transform: "translateX(var(--r))" }}>
      <div className="orbita-z" style={{ animationDelay: `${-1.3 + desfase}s` }}>
        <Bola color={color} tamaño={tamaño} className="-translate-x-1/2 -translate-y-1/2" />
      </div>
    </div>
  );
}

export default function EscenaMascota() {
  const caja = useRef<HTMLDivElement>(null);
  const reducido = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const giroX = useSpring(rx, { stiffness: 90, damping: 16, mass: 0.6 });
  const giroY = useSpring(ry, { stiffness: 90, damping: 16, mass: 0.6 });

  useEffect(() => {
    if (reducido) return;
    const mover = (e: PointerEvent) => {
      const r = caja.current?.getBoundingClientRect();
      if (!r) return;
      const dx = limitar((e.clientX - (r.left + r.width / 2)) / ALCANCE);
      const dy = limitar((e.clientY - (r.top + r.height / 2)) / ALCANCE);
      ry.set(dx * INCLINACION_MAX.y);
      rx.set(-dy * INCLINACION_MAX.x);
    };
    window.addEventListener("pointermove", mover, { passive: true });
    return () => window.removeEventListener("pointermove", mover);
  }, [reducido, rx, ry]);

  return (
    <div
      ref={caja}
      className="relative mx-auto aspect-square w-full max-w-[28rem]"
      style={{ perspective: 1000, ["--r" as string]: "calc(min(100vw - 48px, 28rem) * 0.42)" }}
    >
      <motion.div className="absolute inset-0" style={{ rotateX: giroX, rotateY: giroY, transformStyle: "preserve-3d" }}>
        {/* fondo: disco quieto */}
        <div className="absolute inset-[4%] rounded-full border border-linea bg-noche-800" style={{ transform: "translateZ(-120px)" }} />

        {/* ondas que se expanden desde la mascota */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible" style={{ transform: "translateZ(-60px)" }} aria-hidden="true">
          {[0, 1.5, 3].map((retraso) => (
            <circle key={retraso} cx="50" cy="34" r="44" fill="none" strokeWidth="0.5" className="onda stroke-cian" style={{ animationDelay: `${-retraso}s`, transformOrigin: "50px 34px" }} />
          ))}
        </svg>

        {/* mascota */}
        <div className="absolute inset-x-0 top-[15%] flex justify-center" style={{ transform: "translateZ(50px)" }}>
          <Mascota pose="asomado" src={ARTE_MASCOTA} className="w-[74%]" />
        </div>

        {/* pelotas: derecha roja, izquierda verde, en lados opuestos de la órbita */}
        <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }} aria-hidden="true">
          <Orbita color="roja" tamaño={44} arriba="28%" desfase={0} />
          <Orbita color="verde" tamaño={36} arriba="40%" desfase={-2.6} />
        </div>

        {/* ola frontal: la mascota asoma por detrás */}
        <div className="absolute inset-x-[4%] bottom-[6%] h-[32%] overflow-hidden rounded-b-[2.5rem]" style={{ transform: "translateZ(90px)" }} aria-hidden="true">
          <svg viewBox="0 0 800 200" preserveAspectRatio="none" className="ola-svg block h-full w-[200%] max-w-none" style={{ ["--vel" as string]: "14s" }}>
            <path d="M0 24 Q100 0 200 24 T400 24 T600 24 T800 24 V200 H0 Z" className="fill-noche-700" />
            <path d="M0 24 Q100 0 200 24 T400 24 T600 24 T800 24" fill="none" strokeWidth="3" className="stroke-cian" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
