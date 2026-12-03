"use client";

import { useRef, useState } from "react";

type Eje = "cabeceo" | "guinada" | "alabeo" | "lados" | "arriba" | "adelante";
type Estado = Record<Eje, number>;
type Modo = "girar" | "mover" | "inclinar";

const CERO: Estado = { cabeceo: 0, guinada: 0, alabeo: 0, lados: 0, arriba: 0, adelante: 0 };

const LIMITE: Record<Eje, number> = { cabeceo: 70, guinada: 80, alabeo: 70, lados: 60, arriba: 50, adelante: 90 };

const EJES: { grupo: string; items: { eje: Eje; nombre: string; unidad: "°" | "cm"; color: string }[] }[] = [
  {
    grupo: "Giro",
    items: [
      { eje: "cabeceo", nombre: "Cabeceo", unidad: "°", color: "bg-cian" },
      { eje: "guinada", nombre: "Guiñada", unidad: "°", color: "bg-cian" },
      { eje: "alabeo", nombre: "Alabeo", unidad: "°", color: "bg-cian" },
    ],
  },
  {
    grupo: "Posición",
    items: [
      { eje: "lados", nombre: "Lados", unidad: "cm", color: "bg-ambar" },
      { eje: "arriba", nombre: "Arriba", unidad: "cm", color: "bg-ambar" },
      { eje: "adelante", nombre: "Adelante", unidad: "cm", color: "bg-ambar" },
    ],
  },
];

// Cada modo controla dos ejes: [horizontal, vertical, signo vertical]
const MODOS: Record<Modo, { nombre: string; h: Eje; v: Eje; sv: 1 | -1; paso: number }> = {
  girar: { nombre: "Girar", h: "guinada", v: "cabeceo", sv: -1, paso: 0.6 },
  mover: { nombre: "Mover", h: "lados", v: "arriba", sv: -1, paso: 0.5 },
  inclinar: { nombre: "Inclinar y acercar", h: "alabeo", v: "adelante", sv: -1, paso: 0.6 },
};

const limitar = (eje: Eje, n: number) => Math.max(-LIMITE[eje], Math.min(LIMITE[eje], n));
const valorTexto = (n: number, unidad: string) => `${Math.round(unidad === "cm" ? n / 2 : n)}${unidad === "°" ? "°" : " cm"}`;

const cara = "absolute backface-hidden";

function Celular() {
  return (
    <>
      <div className={`${cara} inset-0 rounded-[18px] border border-white/25 bg-[#2b3b52] p-[7px]`} style={{ transform: "translateZ(8px)" }}>
        <div className="grid size-full grid-cols-2 gap-1 overflow-hidden rounded-xl bg-noche-950 p-1">
          <div className="rounded-lg border border-cian/60" />
          <div className="rounded-lg border border-cian/60" />
        </div>
        <span className="absolute left-1/2 top-[3px] h-[3px] w-8 -translate-x-1/2 rounded-full bg-noche-950" />
      </div>
      <div className={`${cara} inset-0 rounded-[18px] bg-[#22303f]`} style={{ transform: "translateZ(-8px) rotateY(180deg)" }}>
        <span className="absolute left-3 top-3 size-5 rounded-full border border-white/20 bg-noche-900" />
      </div>
      <div className={`${cara} top-0 bg-[#3d5170]`} style={{ width: 16, height: "100%", left: -8, transform: "rotateY(-90deg)" }} />
      <div className={`${cara} top-0 bg-[#3d5170]`} style={{ width: 16, height: "100%", right: -8, transform: "rotateY(90deg)" }} />
      <div className={`${cara} left-0 bg-[#3d5170]`} style={{ height: 16, width: "100%", top: -8, transform: "rotateX(90deg)" }} />
      <div className={`${cara} left-0 bg-[#3d5170]`} style={{ height: 16, width: "100%", bottom: -8, transform: "rotateX(-90deg)" }} />
    </>
  );
}

function Barra({ valor, limite, color }: { valor: number; limite: number; color: string }) {
  const frac = Math.min(1, Math.abs(valor) / limite);
  return (
    <div className="relative mt-1.5 h-1.5 rounded-full bg-noche-600" aria-hidden="true">
      <span className="absolute inset-y-0 left-1/2 w-px bg-white/25" />
      <span className={`absolute inset-y-0 left-1/2 w-1/2 origin-left rounded-r-full ${color}`} style={{ transform: `scaleX(${valor > 0 ? frac : 0})` }} />
      <span className={`absolute inset-y-0 right-1/2 w-1/2 origin-right rounded-l-full ${color}`} style={{ transform: `scaleX(${valor < 0 ? frac : 0})` }} />
    </div>
  );
}

export default function SeisDof() {
  const [est, setEst] = useState<Estado>(CERO);
  const [modo, setModo] = useState<Modo>("girar");
  const [arrastrando, setArrastrando] = useState(false);
  const ultimo = useRef<{ x: number; y: number } | null>(null);

  const aplicar = (m: Modo, dx: number, dy: number) => {
    const { h, v, sv, paso } = MODOS[m];
    setEst((e) => ({ ...e, [h]: limitar(h, e[h] + dx * paso), [v]: limitar(v, e[v] + sv * dy * paso) }));
  };

  const modoDe = (e: { shiftKey: boolean; altKey: boolean }): Modo => (e.shiftKey ? "mover" : e.altKey ? "inclinar" : modo);

  const alMover = (e: React.PointerEvent) => {
    if (!ultimo.current) return;
    aplicar(modoDe(e), e.clientX - ultimo.current.x, e.clientY - ultimo.current.y);
    ultimo.current = { x: e.clientX, y: e.clientY };
  };

  const alTeclear = (e: React.KeyboardEvent) => {
    const flechas: Record<string, [number, number]> = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] };
    const f = flechas[e.key];
    if (f) {
      e.preventDefault();
      aplicar(modoDe(e), f[0], f[1]);
    } else if (e.key === "0" || e.key === "Escape") setEst(CERO);
  };

  const t = `translate3d(${est.lados}px, ${-est.arriba}px, ${est.adelante}px) rotateX(${est.cabeceo}deg) rotateY(${est.guinada}deg) rotateZ(${est.alabeo}deg)`;

  return (
    <div className="mt-8 grid gap-6 md:grid-cols-[1fr_15rem] md:items-stretch">
      <div>
        <div
          role="group"
          tabIndex={0}
          aria-label="Celular en 3D. Arrastra o usa las flechas para girarlo y moverlo; cero o Escape lo centran."
          className={`relative h-72 touch-none select-none overflow-hidden rounded-2xl border border-linea bg-noche-800 md:h-80 ${arrastrando ? "cursor-grabbing" : "cursor-grab"}`}
          style={{ perspective: 800 }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            ultimo.current = { x: e.clientX, y: e.clientY };
            setArrastrando(true);
          }}
          onPointerMove={alMover}
          onPointerUp={() => {
            ultimo.current = null;
            setArrastrando(false);
          }}
          onPointerCancel={() => {
            ultimo.current = null;
            setArrastrando(false);
          }}
          onKeyDown={alTeclear}
        >
          <div className="absolute inset-0 grid place-items-center" style={{ transform: "rotateX(-8deg) rotateY(-14deg)", transformStyle: "preserve-3d" }}>
            <div
              className={`relative h-52 w-[6.5rem] md:h-60 md:w-[7.5rem] ${arrastrando ? "" : "transition-transform duration-300 ease-salida motion-reduce:transition-none"}`}
              style={{ transform: t, transformStyle: "preserve-3d" }}
            >
              <Celular />
            </div>
          </div>
          <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-sm text-tenue">Arrástralo</p>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <div role="radiogroup" aria-label="Qué hace el arrastre" className="flex flex-wrap gap-1 rounded-full border border-linea bg-noche-800 p-1">
            {(Object.keys(MODOS) as Modo[]).map((m) => (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={modo === m}
                onClick={() => setModo(m)}
                className={`h-8 rounded-full px-3 text-sm transition-colors duration-150 ${modo === m ? "bg-tinta text-noche-950" : "text-tenue hover:bg-noche-600 hover:text-tinta"}`}
              >
                {MODOS[m].nombre}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setEst(CERO)}
            className="h-8 rounded-full px-3 text-sm text-tenue transition-colors duration-150 hover:bg-noche-600 hover:text-tinta"
          >
            Centrar
          </button>
        </div>
        <p className="mt-2 text-sm text-tenue">Con Shift mueves y con Alt inclinas, sea cual sea el modo.</p>
      </div>

      <div className="space-y-5">
        {EJES.map((g) => (
          <div key={g.grupo}>
            <h4 className="font-sans text-sm font-medium text-tenue">{g.grupo}</h4>
            <ul className="mt-2 space-y-3">
              {g.items.map(({ eje, nombre, unidad, color }) => {
                const v = est[eje];
                const activo = Math.abs(v) >= 2;
                return (
                  <li key={eje}>
                    <div className="flex items-baseline justify-between text-sm">
                      <span className={`transition-colors duration-150 ${activo ? "text-tinta" : "text-tenue"}`}>{nombre}</span>
                      <span className="tabular-nums text-tenue">{valorTexto(v, unidad)}</span>
                    </div>
                    <Barra valor={v} limite={LIMITE[eje]} color={color} />
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
