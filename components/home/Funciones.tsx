import SeisDof from "./SeisDof";
import PelotasVisor from "./PelotasVisor";
import VideoDemo from "../VideoDemo";
import Revelar from "../Revelar";
import { funciones as f, videos } from "@/lib/datos";

const tarjeta = "relative overflow-hidden rounded-3xl border border-linea bg-noche-700 p-8";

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
              <SeisDof />
              <VideoDemo src={videos.seisDof} titulo="Demostración de seis grados de libertad" className="mt-6" />
            </div>
          </Revelar>
          <Revelar retraso={0.08} className="lg:col-span-2">
            <div className={`${tarjeta} h-full`}>
              <h3 className="text-2xl font-semibold">{f.latencia.titulo}</h3>
              <p className="mt-3 text-tenue">{f.latencia.texto}</p>
            </div>
          </Revelar>
          <Revelar className="lg:col-span-3">
            <div className={`${tarjeta} h-full`}>
              <h3 className="text-2xl font-semibold">{f.steamvr.titulo}</h3>
              <p className="mt-3 text-tenue">{f.steamvr.texto}</p>
            </div>
          </Revelar>
          <Revelar retraso={0.08} className="lg:col-span-3">
            <div className={`${tarjeta} h-full`}>
              <h3 className="text-2xl font-semibold">{f.mandos.titulo}</h3>
              <p className="mt-3 text-tenue">{f.mandos.texto}</p>
            </div>
          </Revelar>
          <Revelar className="lg:col-span-6">
            <div className={`${tarjeta} grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start`}>
              <div>
                <h3 className="text-2xl font-semibold">{f.pelotas.titulo}</h3>
                <p className="mt-3 text-tenue">{f.pelotas.texto}</p>
                <ul className="mt-6 space-y-3">
                  {f.pelotas.puntos.map((t) => (
                    <li key={t} className="border-l-2 border-linea pl-4 text-tinta/90">
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-tenue">{f.pelotas.ayuda}</p>
              </div>
              <PelotasVisor />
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
