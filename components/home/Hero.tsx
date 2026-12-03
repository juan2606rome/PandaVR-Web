import Boton from "../Boton";
import Mascota from "../Mascota";
import Pelota from "../Pelota";

const filas = [
  { nombre: "PC con SteamVR", estado: "Listo" },
  { nombre: "Celular como visor", estado: "Conectado" },
  { nombre: "Mandos", estado: "2 pelotas detectadas" },
];

function EscenaSesion() {
  return (
    <div className="relative mx-auto w-full max-w-md pt-24">
      <Mascota pose="asomado" className="absolute left-1/2 top-0 z-10 w-56 -translate-x-1/2 translate-y-[2px]" />
      <div className="relative rounded-3xl border border-linea bg-noche-700 p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-sans text-base font-semibold tracking-normal">Sesión VR</h2>
          <span className="flex items-center gap-2 text-sm text-menta">
            <span className="size-2 rounded-full bg-menta" aria-hidden="true" />
            Activa
          </span>
        </div>

        <svg viewBox="0 0 320 96" className="mt-6 block w-full" role="img" aria-label="Diagrama: el PC envía video al celular por Wi-Fi y el celular envía su movimiento al PC">
          <rect x="8" y="16" width="72" height="48" rx="8" fill="#111924" stroke="#25324a" strokeWidth="2" />
          <path d="M36 76h16M44 64v12" stroke="#25324a" strokeWidth="2" strokeLinecap="round" />
          <rect x="244" y="12" width="68" height="40" rx="10" fill="#13293b" stroke="#3fb4f0" strokeWidth="2" />
          <circle cx="262" cy="32" r="8" fill="#0a2433" stroke="#3fb4f0" strokeWidth="1.5" />
          <circle cx="294" cy="32" r="8" fill="#0a2433" stroke="#3fb4f0" strokeWidth="1.5" />
          <path d="M80 30 H244" stroke="#3fb4f0" strokeWidth="2" strokeDasharray="6 6" fill="none" className="flujo" />
          <path d="M244 46 H80" stroke="#2fd4c0" strokeWidth="2" strokeDasharray="6 6" strokeOpacity="0.7" className="flujo" style={{ animationDirection: "reverse" }} />
          <text x="162" y="22" textAnchor="middle" fill="#8a99ae" fontSize="11" fontFamily="inherit">video</text>
          <text x="162" y="64" textAnchor="middle" fill="#8a99ae" fontSize="11" fontFamily="inherit">movimiento 6DoF</text>
          <text x="44" y="92" textAnchor="middle" fill="#8a99ae" fontSize="11" fontFamily="inherit">PC</text>
          <text x="278" y="72" textAnchor="middle" fill="#8a99ae" fontSize="11" fontFamily="inherit">Celular</text>
        </svg>

        <ul className="mt-6 divide-y divide-linea border-t border-linea">
          {filas.map((f) => (
            <li key={f.nombre} className="flex h-14 items-center justify-between gap-4">
              <span>{f.nombre}</span>
              <span className="flex items-center gap-2 text-sm text-tenue">
                <span className="size-2 rounded-full bg-cian" aria-hidden="true" />
                {f.estado}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <Pelota className="absolute -bottom-6 -left-4 z-10 sm:-left-8" tamaño={56} />
      <Pelota className="absolute -bottom-10 right-6 z-10" tamaño={44} />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-noche-900 pb-28 pt-32 md:pb-36 md:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="text-[clamp(2.75rem,7vw,5rem)] font-semibold leading-[1.02]">
            Tu celular es tu visor <span className="text-cian">VR</span>
          </h1>
          <p className="mt-6 max-w-xl text-xl text-tenue">
            Juega SteamVR en tu PC con el celular que ya tienes. Seis grados de libertad, mandos con tu celular o pelotas de ping-pong, y baja latencia por Wi-Fi.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Boton href="/descargar">Descargar gratis</Boton>
            <Boton href="/#como-funciona" variante="secundario">
              Ver cómo funciona
            </Boton>
          </div>
          <p className="mt-6 text-sm text-tenue">Windows con SteamVR y celular Android.</p>
        </div>
        <EscenaSesion />
      </div>
    </section>
  );
}
