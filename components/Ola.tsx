/**
 * Separador de sección en forma de ola.
 * `fondo`: clase bg-* de la sección de ARRIBA. `relleno`: clase fill-* del color de la sección de ABAJO.
 * El SVG mide el doble de ancho y se desplaza despacio (periodo exacto: sin salto).
 */
const PERIODO = 720;
const CICLOS = 4;
const ALTO = 96;
const ANCHO = PERIODO * CICLOS;

function trazo() {
  let d = `M0 ${ALTO / 2}`;
  d += ` Q${PERIODO / 4} 8 ${PERIODO / 2} ${ALTO / 2}`;
  for (let i = 1; i < CICLOS * 2; i++) d += ` T${(PERIODO / 2) * (i + 1)} ${ALTO / 2}`;
  return `${d} L${ANCHO} ${ALTO} L0 ${ALTO} Z`;
}

export default function Ola({
  fondo,
  relleno,
  invertida = false,
  velocidad = 40,
}: {
  fondo: string;
  relleno: string;
  invertida?: boolean;
  velocidad?: number;
}) {
  return (
    <div className={`${fondo} overflow-hidden leading-[0] ${invertida ? "scale-y-[-1]" : ""}`} aria-hidden="true">
      <svg
        viewBox={`0 0 ${ANCHO} ${ALTO}`}
        preserveAspectRatio="none"
        className={`ola-svg block h-12 w-[200%] max-w-none md:h-20 ${relleno}`}
        style={{ ["--vel" as string]: `${velocidad}s` }}
      >
        <path d={trazo()} />
      </svg>
    </div>
  );
}
