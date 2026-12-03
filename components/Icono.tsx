/** Iconos de línea propios: un solo trazo (1.75) y tamaño. Heredan el color del texto. */
const trazos = {
  check: "M5 12.5l4.5 4.5L19 7.5",
  descarga: "M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14",
  pc: "M4 5h16v11H4zM9 20h6M12 16v4",
  celular: "M8 3h8a1 1 0 011 1v16a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1zM11 18h2",
  mas: "M12 5v14M5 12h14",
} as const;

export default function Icono({ nombre, tamaño = 20, className = "" }: { nombre: keyof typeof trazos; tamaño?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={tamaño} height={tamaño} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={trazos[nombre]} />
    </svg>
  );
}
