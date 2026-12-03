/** Pelota de ping-pong dibujada en SVG. Decorativa. Los colores son los de los mandos: derecha roja, izquierda verde. */
export const COLORES_BOLA = {
  naranja: { relleno: "#f28a3c", borde: "#c9631a", brillo: "#ffd2a8" },
  roja: { relleno: "#e5484d", borde: "#a82a30", brillo: "#ffc9cb" },
  verde: { relleno: "#3fb86f", borde: "#25804a", brillo: "#c9f2d8" },
} as const;

export type ColorBola = keyof typeof COLORES_BOLA;

export default function Bola({
  color = "naranja",
  tamaño = 40,
  className = "",
}: {
  color?: ColorBola;
  tamaño?: number;
  className?: string;
}) {
  const c = COLORES_BOLA[color];
  return (
    <svg viewBox="0 0 56 56" width={tamaño} height={tamaño} className={`block ${className}`} aria-hidden="true">
      <circle cx="28" cy="28" r="26" fill={c.relleno} stroke={c.borde} strokeWidth="2" />
      <ellipse cx="19" cy="17" rx="9" ry="6" fill={c.brillo} opacity="0.7" transform="rotate(-30 19 17)" />
      <path d="M14 38 Q28 48 42 38" stroke={c.borde} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}
