import Icono from "../Icono";
import Punto from "../Punto";
import Revelar from "../Revelar";

const menu = ["Inicio", "Conexión", "Mandos", "Guardián", "Pantallas", "Ajustes", "Cuenta"];

const interruptores = [
  { nombre: "Mandos", detalle: "1 mando en Gratis, 2 con Premium", premium: false, activo: true },
  { nombre: "Guardián", detalle: "Avisa cuando te acercas a un límite", premium: true, activo: true },
  { nombre: "Seguimiento de posición", detalle: "Pelotas de ping-pong y ARCore", premium: true, activo: false },
];

function Interruptor({ activo }: { activo: boolean }) {
  return (
    <span className={`flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 ${activo ? "justify-end bg-acento-fuerte" : "justify-start bg-linea-fuerte"}`}>
      <span className="size-5 rounded-full bg-white shadow-ventana" />
    </span>
  );
}

/** Maqueta en código de la app de escritorio (decorativa). */
function Ventana() {
  return (
    <div
      role="img"
      aria-label="Maqueta del panel de PandaVR en Windows: barra lateral con Inicio, Conexión, Mandos, Guardián, Pantallas, Ajustes y Cuenta, y la pantalla de Inicio con el celular conectado y los interruptores de Mandos, Guardián y Seguimiento de posición"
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
          {menu.map((m, i) => (
            <li
              key={m}
              className={`flex h-9 items-center gap-2 rounded-xl px-3 text-sm ${i === 0 ? "bg-white font-medium text-tinta shadow-ventana" : "text-suave"}`}
            >
              {m}
            </li>
          ))}
        </ul>
        <div className="p-4 md:p-5">
          <p className="text-lg font-semibold">Inicio</p>
          <div className="mt-3 flex items-center gap-3 rounded-2xl bg-white/70 p-3 shadow-ventana">
            <span className="flex size-10 items-center justify-center rounded-xl bg-hundido text-acento-fuerte">
              <Icono nombre="celular" tamaño={20} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">Celular conectado</p>
              <p className="text-sm text-tenue">Android · Wi-Fi 5 GHz</p>
            </div>
            <span className="flex items-center gap-1.5 text-sm text-suave">
              <Punto />
              Listo
            </span>
          </div>
          <ul className="mt-3 space-y-2">
            {interruptores.map((i) => (
              <li key={i.nombre} className="flex items-center gap-3 rounded-2xl bg-white/70 px-3 py-2.5 shadow-ventana">
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 text-sm font-medium">
                    {i.nombre}
                    {i.premium && <span className="rounded-full bg-[#e2efff] px-2 text-xs font-medium text-acento-fuerte">Premium</span>}
                  </p>
                  <p className="text-sm text-tenue">{i.detalle}</p>
                </div>
                <Interruptor activo={i.activo} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function PanelPc() {
  return (
    <section id="panel" className="scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 md:px-8 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
        <Revelar>
          <h2 className="t-seccion">El panel de PandaVR en tu PC</h2>
          <p className="mt-4 text-lg text-suave">
            Desde Windows ves si tu celular está conectado y enciendes lo que necesites: mandos, Guardián y seguimiento de posición.
          </p>
          <p className="mt-4 text-suave">Las funciones marcadas como Premium se desbloquean con el pago único.</p>
        </Revelar>
        <Revelar retraso={0.06}>
          <Ventana />
        </Revelar>
      </div>
    </section>
  );
}
