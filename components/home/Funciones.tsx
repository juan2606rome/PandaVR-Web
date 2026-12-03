import Pelota from "../Pelota";
import Revelar from "../Revelar";
import { funciones as f } from "@/lib/datos";

const tarjeta = "relative overflow-hidden rounded-3xl border border-linea bg-noche-700 p-8";

function Ejes() {
  return (
    <svg viewBox="0 0 240 160" className="mt-8 block w-full max-w-sm" role="img" aria-label="Seis grados de libertad: tres ejes de movimiento y tres de giro">
      <g stroke="#25324a" strokeWidth="1.5">
        <path d="M120 80L120 16M120 80L200 120M120 80L40 120" />
      </g>
      <g fill="none" strokeWidth="2.5" strokeLinecap="round">
        <path d="M120 80V24" stroke="#3fb4f0" />
        <path d="M120 80L192 116" stroke="#2fd4c0" />
        <path d="M120 80L48 116" stroke="#f0b45a" />
      </g>
      <g fill="none" stroke="#8a99ae" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 5">
        <ellipse cx="120" cy="80" rx="52" ry="18" />
        <ellipse cx="120" cy="80" rx="18" ry="52" />
      </g>
      <circle cx="120" cy="80" r="7" fill="#e6edf6" />
      <text x="126" y="16" fill="#8a99ae" fontSize="12">arriba</text>
      <text x="170" y="144" fill="#8a99ae" fontSize="12">adelante</text>
      <text x="14" y="144" fill="#8a99ae" fontSize="12">lados</text>
    </svg>
  );
}

export default function Funciones() {
  return (
    <section id="funciones" className="scroll-mt-24 bg-noche-900 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Revelar>
          <h2 className="max-w-2xl text-3xl font-semibold md:text-5xl">Lo que hace tu celular dentro de la realidad virtual</h2>
        </Revelar>
        <div className="mt-14 grid gap-4 lg:grid-cols-6">
          <Revelar className="lg:col-span-4">
            <div className={`${tarjeta} h-full`}>
              <h3 className="max-w-md text-2xl font-semibold">{f.seisDof.titulo}</h3>
              <p className="mt-3 max-w-md text-tenue">{f.seisDof.texto}</p>
              <Ejes />
            </div>
          </Revelar>
          <Revelar retraso={0.08} className="lg:col-span-2">
            <div className={`${tarjeta} h-full`}>
              <h3 className="text-2xl font-semibold">{f.latencia.titulo}</h3>
              <p className="mt-3 text-tenue">{f.latencia.texto}</p>
            </div>
          </Revelar>
          <Revelar className="lg:col-span-2">
            <div className={`${tarjeta} h-full`}>
              <h3 className="text-2xl font-semibold">{f.steamvr.titulo}</h3>
              <p className="mt-3 text-tenue">{f.steamvr.texto}</p>
            </div>
          </Revelar>
          <Revelar retraso={0.08} className="lg:col-span-2">
            <div className={`${tarjeta} h-full`}>
              <h3 className="text-2xl font-semibold">{f.mandos.titulo}</h3>
              <p className="mt-3 text-tenue">{f.mandos.texto}</p>
            </div>
          </Revelar>
          <Revelar retraso={0.16} className="lg:col-span-2">
            <div className={`${tarjeta} h-full`}>
              <h3 className="text-2xl font-semibold">{f.pelotas.titulo}</h3>
              <p className="mt-3 text-tenue">{f.pelotas.texto}</p>
              <div className="mt-6 flex gap-3">
                <Pelota tamaño={44} />
                <Pelota tamaño={44} />
              </div>
            </div>
          </Revelar>
          <Revelar className="lg:col-span-6">
            <div className={`${tarjeta} grid gap-4 md:grid-cols-[1fr_1.4fr] md:items-center`}>
              <h3 className="text-2xl font-semibold">{f.privacidad.titulo}</h3>
              <p className="text-tenue">{f.privacidad.texto}</p>
            </div>
          </Revelar>
        </div>
      </div>
    </section>
  );
}
