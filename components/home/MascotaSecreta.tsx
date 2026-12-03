"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Mascota from "../Mascota";
import Bola, { type ColorBola } from "../Bola";

/**
 * Mascota del cierre con sorpresa: cinco clics seguidos (menos de 2 s entre cada uno)
 * hacen que el panda salte y suelte pelotas de ping-pong. Funciona con teclado
 * (es un botón) y con prefers-reduced-motion queda una versión estática.
 */
const CLICS = 5;
const PAUSA_MAX_MS = 2000;
const COLORES: ColorBola[] = ["roja", "verde", "naranja"];

type Pieza = { id: number; color: ColorBola; dx: number; arriba: number; caida: number; tam: number; dur: number };

const crearPiezas = (): Pieza[] =>
  Array.from({ length: 22 }, (_, id) => ({
    id,
    color: COLORES[id % COLORES.length],
    dx: (Math.random() - 0.5) * 380,
    arriba: 70 + Math.random() * 130,
    caida: 80 + Math.random() * 120,
    tam: 14 + Math.round(Math.random() * 10),
    dur: 1.6 + Math.random() * 0.7,
  }));

export default function MascotaSecreta({ className = "" }: { className?: string }) {
  const reducido = useReducedMotion();
  const cuenta = useRef({ n: 0, t: 0 });
  const temporizador = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [piezas, setPiezas] = useState<Pieza[]>([]);

  useEffect(() => () => clearTimeout(temporizador.current), []);

  const alPulsar = () => {
    const ahora = performance.now();
    cuenta.current.n = ahora - cuenta.current.t > PAUSA_MAX_MS ? 1 : cuenta.current.n + 1;
    cuenta.current.t = ahora;
    if (cuenta.current.n < CLICS) return;
    cuenta.current.n = 0;
    setPiezas(crearPiezas());
    clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => setPiezas([]), reducido ? 3500 : 3000);
  };

  const activo = piezas.length > 0;

  return (
    <div className={className}>
      <motion.button
        type="button"
        onClick={alPulsar}
        aria-label="Panda con visor. Púlsalo cinco veces seguidas para una sorpresa"
        className="block w-full rounded-2xl"
        animate={activo && !reducido ? { y: [0, -64, 0, -28, 0], rotate: [0, -6, 6, -3, 0] } : { y: 0, rotate: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <Mascota pose="sentado" className="w-full" />
      </motion.button>

      <p role="status" className="sr-only">
        {activo ? "El panda se alegra y suelta pelotas de ping-pong" : ""}
      </p>
      {activo && (
        <span className="pointer-events-none absolute left-full top-6 ml-3 whitespace-nowrap rounded-xl bg-tinta px-3 py-1.5 text-sm font-medium text-noche-950" aria-hidden="true">
          Listo para jugar
        </span>
      )}

      <div className="pointer-events-none absolute left-1/2 top-4" aria-hidden="true">
        {piezas.map((p) =>
          reducido ? (
            <span key={p.id} className="absolute" style={{ transform: `translate(${p.dx * 0.6}px, ${-p.arriba * 0.5}px)` }}>
              <Bola color={p.color} tamaño={p.tam} />
            </span>
          ) : (
            <motion.span
              key={p.id}
              className="absolute"
              initial={{ x: 0, y: 0, opacity: 1 }}
              animate={{ x: [0, p.dx], y: [0, -p.arriba, p.caida], opacity: [1, 1, 0] }}
              transition={{ duration: p.dur, ease: ["easeOut", "easeIn"], times: [0, 0.45, 1] }}
            >
              <Bola color={p.color} tamaño={p.tam} />
            </motion.span>
          ),
        )}
      </div>
    </div>
  );
}
