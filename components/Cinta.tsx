"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

type Color = "cian" | "ambar" | "coral" | "menta";

const colores: Record<Color, { banda: string; texto: string }> = {
  cian: { banda: "stroke-cian", texto: "fill-noche-950" },
  ambar: { banda: "stroke-ambar", texto: "fill-noche-950" },
  coral: { banda: "stroke-coral", texto: "fill-noche-950" },
  menta: { banda: "stroke-menta", texto: "fill-noche-950" },
};

export type Banda = {
  texto: string;
  color: Color;
  /** Píxeles por segundo (en unidades del dibujo). */
  velocidad?: number;
  reversa?: boolean;
};

// Geometría: la curva es una onda de periodo 720 que se extiende más allá del encuadre.
// Dos bandas usan fases opuestas y se cruzan cada 360 unidades; el centro (x = 720) es un cruce.
const ANCHO = 1440;
const ALTO = 160;
const X0 = -1080;
const MEDIO = 360;
const AMPLITUD = 24;
const GROSOR = 52;
const LARGO_APROX = 4400;

function curva(signo: 1 | -1) {
  let d = `M${X0} ${ALTO / 2} Q${X0 + MEDIO / 2} ${ALTO / 2 - signo * 2 * AMPLITUD} ${X0 + MEDIO} ${ALTO / 2}`;
  for (let i = 2; i <= 10; i++) d += ` T${X0 + MEDIO * i} ${ALTO / 2}`;
  return d;
}

function TextoBanda({ banda, signo }: { banda: Banda; signo: 1 | -1 }) {
  const id = useId().replace(/:/g, "");
  const medida = useRef<SVGTextElement>(null);
  const reducido = useReducedMotion();
  const [unidad, setUnidad] = useState(0);
  const { texto, color, velocidad = 60, reversa = false } = banda;
  const patron = `${texto}  •  `;

  // Mide un ciclo de texto para que el desplazamiento sea exactamente un ciclo (bucle sin salto).
  useEffect(() => {
    const medir = () => medida.current && setUnidad(medida.current.getComputedTextLength());
    medir();
    document.fonts?.ready.then(medir);
  }, [patron]);

  const repeticiones = unidad > 0 ? Math.ceil(LARGO_APROX / unidad) + 2 : 16;
  const mover = !reducido && unidad > 0;

  return (
    <>
      <path id={id} d={curva(signo)} fill="none" className={colores[color].banda} strokeWidth={GROSOR} strokeLinecap="butt" />
      <text ref={medida} visibility="hidden" className="font-display" fontSize="30" fontWeight="600">
        {patron}
      </text>
      <text className={`font-display ${colores[color].texto}`} fontSize="30" fontWeight="600" dy="0.35em">
        <textPath href={`#${id}`} startOffset={reversa ? -unidad : 0}>
          {mover && (
            <animate
              attributeName="startOffset"
              from={reversa ? -unidad : 0}
              to={reversa ? 0 : -unidad}
              dur={`${unidad / velocidad}s`}
              repeatCount="indefinite"
            />
          )}
          {patron.repeat(repeticiones)}
        </textPath>
      </text>
    </>
  );
}

/**
 * Cintas decorativas (aria-hidden). Cada BANDA es una curva ondulada SVG y su texto
 * sigue esa misma trayectoria con <textPath>; el texto avanza animando startOffset
 * (sin ondular letra por letra). Con dos bandas, las curvas están en contrafase y se cruzan.
 * Con prefers-reduced-motion el texto queda quieto.
 */
export default function Cintas({ bandas, className = "" }: { bandas: Banda[]; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none relative h-[7.5rem] md:h-40 ${className}`}>
      <svg
        viewBox={`0 0 ${ANCHO} ${ALTO}`}
        className="absolute left-1/2 top-0 h-full w-auto min-w-[1100px] -translate-x-1/2 overflow-visible"
      >
        {bandas.map((b, i) => (
          <TextoBanda key={b.texto} banda={b} signo={i % 2 === 0 ? 1 : -1} />
        ))}
      </svg>
    </div>
  );
}
