import Link from "next/link";

/** Fondo de la baldosa de la marca (icono de app oscuro). */
const FONDO_BALDOSA = "#1E2638";

/**
 * Marca de PandaVR: orejas, visor con brillo de lente, nariz y boca en un solo color (currentColor).
 * `hueco` es el color de la superficie: separa las orejas del visor y dibuja el brillo, así que debe coincidir con el fondo.
 */
export function PandaMarca({ className = "", hueco = "var(--color-hueco)" }: { className?: string; hueco?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true" className={className}>
      <circle cx="26" cy="28" r="18" />
      <circle cx="94" cy="28" r="18" />
      <path
        d="M31 46h58a20 20 0 0 1 0 40H72c-5 0-8-3-12-7-4 4-7 7-12 7H31a20 20 0 0 1 0-40Z"
        stroke={hueco}
        strokeWidth="8"
        paintOrder="stroke"
      />
      <path
        d="M36 61c3-5 8-7 13-7M69 61c3-5 8-7 13-7"
        fill="none"
        stroke={hueco}
        strokeWidth="3.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path d="M52 90h16a3 3 0 0 1 2.2 5l-8 8a3 3 0 0 1-4.4 0l-8-8A3 3 0 0 1 52 90Z" />
      <path
        d="M60 102v4M60 106c0 4-3 7-7.5 7M60 106c0 4 3 7 7.5 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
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

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 rounded-full text-tinta ${className}`} aria-label="PandaVR, inicio">
      <BaldosaPanda />
      <span className="text-lg font-semibold leading-none">PandaVR</span>
    </Link>
  );
}
