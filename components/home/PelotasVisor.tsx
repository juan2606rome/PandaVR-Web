"use client";

import { useRef, useState } from "react";
import Bola, { type ColorBola } from "../Bola";

type Mano = "derecha" | "izquierda";
type Punto = { x: number; y: number; d: number }; // x, y en 0..1 del encuadre; d = distancia estimada en metros

const MANOS: { id: Mano; nombre: string; color: ColorBola; nombreColor: string; borde: string; texto: string }[] = [
  { id: "derecha", nombre: "Mano derecha", color: "roja", nombreColor: "roja", borde: "border-[#e5484d]", texto: "text-[#ff8a8e]" },
  { id: "izquierda", nombre: "Mano izquierda", color: "verde", nombreColor: "verde", borde: "border-[#3fb86f]", texto: "text-[#6fe0a0]" },
];

const D_MIN = 0.5;
const D_MAX = 3;
const limitar = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
const num = (n: number, dec = 2) => n.toFixed(dec).replace(".", ",");
// Cuanto más lejos, más pequeña se ve la pelota en la cámara.
const tamañoBola = (d: number) => Math.round(72 - 18 * d);

export default function PelotasVisor() {
  const marco = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<Record<Mano, Punto>>({
    derecha: { x: 0.7, y: 0.42, d: 1.2 },
    izquierda: { x: 0.3, y: 0.52, d: 1.5 },
  });
  const [arrastrada, setArrastrada] = useState<Mano | null>(null);

  const cambiar = (m: Mano, p: Partial<Punto>) => setPos((v) => ({ ...v, [m]: { ...v[m], ...p } }));

  const alMover = (e: React.PointerEvent, m: Mano) => {
    if (arrastrada !== m || !marco.current) return;
    const r = marco.current.getBoundingClientRect();
    cambiar(m, { x: limitar((e.clientX - r.left) / r.width), y: limitar((e.clientY - r.top) / r.height) });
  };

  const alTeclear = (e: React.KeyboardEvent, m: Mano) => {
    const paso = 0.04;
    const f: Record<string, [number, number]> = { ArrowLeft: [-paso, 0], ArrowRight: [paso, 0], ArrowUp: [0, -paso], ArrowDown: [0, paso] };
    if (!f[e.key]) return;
    e.preventDefault();
    cambiar(m, { x: limitar(pos[m].x + f[e.key][0]), y: limitar(pos[m].y + f[e.key][1]) });
  };

  return (
    <div>
      <div
        ref={marco}
        className="relative aspect-[4/3] select-none overflow-hidden rounded-2xl border border-linea bg-noche-950"
        style={{ backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "25% 33.333%" }}
      >
        <span className="pointer-events-none absolute left-3 top-3 text-sm text-tenue">Webcam del PC</span>
        {MANOS.map((m) => {
          const p = pos[m.id];
          const t = tamañoBola(p.d);
          const activa = arrastrada === m.id;
          return (
            <div
              key={m.id}
              role="group"
              tabIndex={0}
              aria-label={`Pelota ${m.nombreColor}, ${m.nombre.toLowerCase()}. Arrástrala o usa las flechas.`}
              className={`absolute touch-none rounded-full ${activa ? "cursor-grabbing" : "cursor-grab"}`}
              style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%`, width: t + 24, height: t + 24, transform: "translate(-50%, -50%)" }}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                setArrastrada(m.id);
              }}
              onPointerMove={(e) => alMover(e, m.id)}
              onPointerUp={() => setArrastrada(null)}
              onPointerCancel={() => setArrastrada(null)}
              onKeyDown={(e) => alTeclear(e, m.id)}
            >
              {/* círculo de detección */}
              <span className={`pointer-events-none absolute inset-0 rounded-full border-2 border-dashed ${m.borde}`} />
              <span className="absolute inset-0 grid place-items-center">
                <Bola color={m.color} tamaño={t} />
              </span>
              <span className={`pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-xs tabular-nums ${m.texto}`}>
                {num(p.x)} · {num(p.y)}
              </span>
            </div>
          );
        })}
      </div>

      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {MANOS.map((m) => {
          const p = pos[m.id];
          return (
            <li key={m.id} className="rounded-2xl border border-linea bg-noche-800 p-4">
              <div className="flex items-center gap-2">
                <Bola color={m.color} tamaño={16} />
                <span className="text-sm font-medium">
                  {m.nombre} · pelota {m.nombreColor}
                </span>
              </div>
              <dl className="mt-3 grid grid-cols-[2.5rem_2.5rem_1fr] gap-2 text-sm tabular-nums">
                <div>
                  <dt className="text-tenue">x</dt>
                  <dd>{num(p.x)}</dd>
                </div>
                <div>
                  <dt className="text-tenue">y</dt>
                  <dd>{num(p.y)}</dd>
                </div>
                <div>
                  <dt className="text-tenue">Profundidad</dt>
                  <dd>{num(p.d)} m</dd>
                </div>
              </dl>
              <label className="mt-3 block text-sm text-tenue">
                Distancia a la cámara
                <input
                  type="range"
                  min={D_MIN}
                  max={D_MAX}
                  step={0.05}
                  value={p.d}
                  onChange={(e) => cambiar(m.id, { d: Number(e.target.value) })}
                  className="mt-1 block h-5 w-full accent-cian"
                />
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
