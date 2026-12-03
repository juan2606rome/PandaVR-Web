"use client";

import { useEffect, useId, useRef } from "react";
import { motion } from "motion/react";

/**
 * Mascota de PandaVR: panda con visor VR.
 *
 * Para usar el arte final, pasa `src` (PNG/SVG/WebP con fondo transparente, una
 * imagen por pose) o reemplaza los archivos de /public/mascota/{pose}.png y
 * cambia RUTAS_ARTE. Sin `src` se dibuja el SVG de relleno de abajo.
 *
 * Poses:
 *  - asomado: solo cabeza y patas; se coloca sobre el borde superior de una tarjeta.
 *  - sentado: cuerpo completo con las piernas colgando; se sienta en el borde de una tarjeta.
 */
export type PoseMascota = "asomado" | "sentado";

const TAMAÑOS: Record<PoseMascota, { ancho: number; alto: number }> = {
  asomado: { ancho: 200, alto: 112 },
  sentado: { ancho: 200, alto: 232 },
};

const CREMA = "#f1f5f1";
const TINTA = "#0d110e";
const CONTORNO = "#4b5a70";

function Cabeza({ cy, id }: { cy: number; id: string }) {
  return (
    <g>
      <circle cx="52" cy={cy - 46} r="24" fill={TINTA} stroke={CONTORNO} strokeWidth="2" />
      <circle cx="148" cy={cy - 46} r="24" fill={TINTA} stroke={CONTORNO} strokeWidth="2" />
      <ellipse cx="100" cy={cy} rx="66" ry="56" fill={CREMA} />
      {/* correa del visor */}
      <rect x="36" y={cy - 8} width="128" height="16" rx="8" fill={TINTA} />
      {/* visor */}
      <rect x="40" y={cy - 28} width="120" height="48" rx="22" fill={`url(#v${id})`} />
      <rect x="48" y={cy - 20} width="104" height="32" rx="16" fill="#0a2433" />
      <g style={{ transform: "translate(calc(var(--mx, 0) * 6px), calc(var(--my, 0) * 4px))" }}>
        <circle cx="78" cy={cy - 4} r="7" fill="#e6f7ff" />
        <circle cx="122" cy={cy - 4} r="7" fill="#e6f7ff" />
        <circle cx="80" cy={cy - 6} r="2.5" fill="#0a2433" />
        <circle cx="124" cy={cy - 6} r="2.5" fill="#0a2433" />
      </g>
      <path d={`M54 ${cy - 16} Q100 ${cy - 26} 146 ${cy - 16}`} stroke="#ffffff" strokeOpacity="0.35" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* nariz y boca */}
      <ellipse cx="100" cy={cy + 30} rx="9" ry="6" fill={TINTA} />
      <path d={`M90 ${cy + 40} Q100 ${cy + 48} 110 ${cy + 40}`} stroke={TINTA} strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Relleno({ pose, id }: { pose: PoseMascota; id: string }) {
  const { ancho, alto } = TAMAÑOS[pose];
  return (
    <svg viewBox={`0 0 ${ancho} ${alto}`} width={ancho} height={alto} className="block h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`v${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3fb4f0" />
          <stop offset="1" stopColor="#2fd4c0" />
        </linearGradient>
      </defs>
      {pose === "asomado" ? (
        <>
          <Cabeza cy={64} id={id} />
          <ellipse cx="44" cy="110" rx="20" ry="13" fill={TINTA} stroke={CONTORNO} strokeWidth="2" />
          <ellipse cx="156" cy="110" rx="20" ry="13" fill={TINTA} stroke={CONTORNO} strokeWidth="2" />
        </>
      ) : (
        <>
          {/* piernas colgando por delante del borde */}
          <rect x="52" y="146" width="34" height="78" rx="17" fill={TINTA} stroke={CONTORNO} strokeWidth="2" />
          <rect x="114" y="146" width="34" height="78" rx="17" fill={TINTA} stroke={CONTORNO} strokeWidth="2" />
          <ellipse cx="100" cy="150" rx="58" ry="44" fill={CREMA} />
          <rect x="22" y="104" width="30" height="66" rx="15" fill={TINTA} stroke={CONTORNO} strokeWidth="2" />
          <rect x="148" y="104" width="30" height="66" rx="15" fill={TINTA} stroke={CONTORNO} strokeWidth="2" />
          <Cabeza cy={62} id={id} />
        </>
      )}
    </svg>
  );
}

export default function Mascota({
  pose = "asomado",
  src,
  alt = "",
  className = "",
}: {
  pose?: PoseMascota;
  /** Imagen de arte final. Si falta, se usa el SVG de relleno. */
  src?: string;
  alt?: string;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const { ancho, alto } = TAMAÑOS[pose];

  // Los ojos siguen al puntero (se omite con prefers-reduced-motion).
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mover = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
      el.style.setProperty("--mx", String(Math.max(-1, Math.min(1, dx))));
      el.style.setProperty("--my", String(Math.max(-1, Math.min(1, dy))));
    };
    window.addEventListener("pointermove", mover, { passive: true });
    return () => window.removeEventListener("pointermove", mover);
  }, []);

  return (
    <motion.div
      ref={ref}
      className={`pointer-events-auto select-none ${className}`}
      style={{ aspectRatio: `${ancho} / ${alto}` }}
      initial={{ y: pose === "asomado" ? 40 : 16, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ rotate: pose === "asomado" ? -3 : 2 }}
      whileTap={{ scale: 0.96, y: -6 }}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" className="block h-full w-full object-contain" draggable={false} />
      ) : (
        <Relleno pose={pose} id={id} />
      )}
    </motion.div>
  );
}
