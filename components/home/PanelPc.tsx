import Icono from "../Icono";
import Punto from "../Punto";
import Revelar from "../Revelar";
import { obtenerIdioma } from "@/lib/i18n";
import type { Diccionario } from "@/lib/i18n/es";

const estados = [
  { premium: false, activo: true },
  { premium: true, activo: true },
  { premium: true, activo: false },
];

function Interruptor({ activo }: { activo: boolean }) {
  return (
    <span className={`flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 ${activo ? "justify-end bg-acento-fuerte" : "justify-start bg-linea-fuerte"}`}>
      <span className="size-5 rounded-full bg-white shadow-ventana" />
    </span>
  );
}

/** Maqueta en código de la app de escritorio (decorativa). */
function Ventana({ p }: { p: Diccionario["panel"] }) {
  return (
    <div
      role="img"
      aria-label={p.aria}
      className="panel overflow-hidden"
    >
      <div className="flex items-center gap-2 border-b border-linea px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-sm font-medium text-tenue">PandaVR</span>
      </div>
      <div className="grid sm:grid-cols-[10.5rem_1fr]" aria-hidden="true">
        <ul className="hidden gap-1 border-r border-linea p-3 sm:grid sm:content-start">
          {p.menu.map((m, i) => (
            <li
              key={m}
              className={`flex h-9 items-center gap-2 rounded-xl px-3 text-sm ${i === 0 ? "bg-white font-medium text-tinta shadow-ventana" : "text-suave"}`}
            >
              {m}
            </li>
          ))}
        </ul>
        <div className="p-4 md:p-5">
          <p className="text-lg font-semibold">{p.menu[0]}</p>
          <div className="mt-3 flex items-center gap-3 rounded-2xl bg-white/70 p-3 shadow-ventana">
            <span className="flex size-10 items-center justify-center rounded-xl bg-hundido text-acento-fuerte">
              <Icono nombre="celular" tamaño={20} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{p.celularConectado}</p>
              <p className="text-sm text-tenue">{p.androidWifi}</p>
            </div>
            <span className="flex items-center gap-1.5 text-sm text-suave">
              <Punto />
              {p.listo}
            </span>
          </div>
          <ul className="mt-3 space-y-2">
            {p.interruptores.map((i, n) => (
              <li key={i.nombre} className="flex items-center gap-3 rounded-2xl bg-white/70 px-3 py-2.5 shadow-ventana">
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 text-sm font-medium">
                    {i.nombre}
                    {estados[n].premium && <span className="rounded-full bg-[#e2efff] px-2 text-xs font-medium text-acento-fuerte">{p.etiquetaPremium}</span>}
                  </p>
                  <p className="text-sm text-tenue">{i.detalle}</p>
                </div>
                <Interruptor activo={estados[n].activo} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default async function PanelPc() {
  const { t } = await obtenerIdioma();
  return (
    <section id="panel" className="scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 md:px-8 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
        <Revelar desde="izquierda">
          <h2 className="t-seccion">{t.panel.titulo}</h2>
          <p className="mt-4 text-lg text-suave">
            {t.panel.texto}
          </p>
          <p className="mt-4 text-suave">{t.panel.premium}</p>
        </Revelar>
        <Revelar desde="derecha" retraso={0.1}>
          <Ventana p={t.panel} />
        </Revelar>
      </div>
    </section>
  );
}
