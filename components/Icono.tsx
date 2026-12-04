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
  movimiento: "M12 3v18M3 12h18M12 3l-2 2M12 3l2 2M12 21l-2-2M12 21l2-2M3 12l2-2M3 12l2 2M21 12l-2-2M21 12l-2 2",
  rayo: "M13 3L5 13.5h6L10 21l8-10.5h-6z",
  mando: "M7 8h10a4 4 0 014 4v2a2.5 2.5 0 01-4.3 1.7L15 14.5H9l-1.7 1.2A2.5 2.5 0 013 14v-2a4 4 0 014-4zM8 10.5v3M6.5 12h3M16 11.5h.01M18 13h.01",
  pelota: "M12 3a9 9 0 100 18 9 9 0 000-18zM4 9c5 2 11 2 16 0",
} as const;

export default function Icono({ nombre, tamaño = 18, className = "" }: { nombre: keyof typeof trazos; tamaño?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={tamaño} height={tamaño} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={trazos[nombre]} />
    </svg>
  );
}
