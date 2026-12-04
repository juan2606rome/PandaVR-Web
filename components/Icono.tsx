/** Iconos de línea propios: un solo trazo (1.5) y tamaño. Heredan el color del texto. */
const trazos = {
  descarga: "M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14",
  pc: "M4 5h16v11H4zM9 20h6M12 16v4",
  celular: "M8 3h8a1 1 0 011 1v16a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1zM11 18h2",
  mas: "M12 5v14M5 12h14",
  check: "M5 12.5l4.5 4.5L19 7.5",
  alerta: "M12 8v5M12 16.5v.01M12 3l9.5 17h-19z",
  menu: "M4 8h16M4 16h16",
  cerrar: "M6 6l12 12M18 6L6 18",
  escudo: "M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z",
  idioma: "M12 2a10 10 0 1 0 0 20a10 10 0 0 0 0-20M2 12h20M12 2a14.5 14.5 0 0 0 0 20a14.5 14.5 0 0 0 0-20",
} as const;

export default function Icono({ nombre, tamaño = 18, className = "" }: { nombre: keyof typeof trazos; tamaño?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={tamaño} height={tamaño} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={trazos[nombre]} />
    </svg>
  );
}
