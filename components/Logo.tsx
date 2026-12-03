import Link from "next/link";

/** Fondo de la baldosa de la marca (icono de app oscuro). */
const FONDO_BALDOSA = "#1E2638";

/**
 * Marca de PandaVR: orejas, visor, nariz y boca en un solo color (currentColor).
 * `hueco` es el color de la superficie: separa las orejas del visor, así que debe coincidir con el fondo.
 */
export function PandaMarca({ className = "", hueco = "var(--color-hueco)" }: { className?: string; hueco?: string }) {
  // Geometría oficial: public/marca/panda-icono.svg (sin detalles dentro del visor).
  return (
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true" className={className}>
      <circle cx="28" cy="30" r="15" />
      <circle cx="92" cy="30" r="15" />
      <path
        d="M31 40h58a21 21 0 0 1 0 42H72c-5 0-8-3-12-7-4 4-7 7-12 7H31a21 21 0 0 1 0-42Z"
        stroke={hueco}
        strokeWidth="5"
        paintOrder="stroke"
      />
      <path d="M54.5 86.5h11a2 2 0 0 1 1.5 3.3l-5.5 5.4a2 2 0 0 1-3 0l-5.5-5.4a2 2 0 0 1 1.5-3.3Z" />
      <path
        d="M60 95v3.5c0 4-3 6.5-6.5 6.5S48 102.5 48 99M60 98.5c0 4 3 6.5 6.5 6.5S72 102.5 72 99"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Panda blanco dentro de una baldosa oscura tipo icono de app (radio 28 % del lado). */
export function BaldosaPanda({ tamaño = 34 }: { tamaño?: number }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center text-white"
      style={{ width: tamaño, height: tamaño, borderRadius: tamaño * 0.28, background: FONDO_BALDOSA }}
    >
      <PandaMarca className="size-[84%]" hueco={FONDO_BALDOSA} />
    </span>
  );
}

export default function Logo({ className = "", etiqueta = "PandaVR" }: { className?: string; etiqueta?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 rounded-full text-tinta ${className}`} aria-label={etiqueta}>
      <BaldosaPanda />
      <span className="text-lg font-semibold leading-none">PandaVR</span>
    </Link>
  );
}
