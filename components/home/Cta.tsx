import Boton from "../Boton";
import MascotaSecreta from "./MascotaSecreta";
import Revelar from "../Revelar";

export default function Cta() {
  return (
    <section className="bg-noche-900 pb-24 pt-32 md:pb-32">
      <div className="mx-auto max-w-5xl px-6">
        <Revelar className="relative">
          <MascotaSecreta className="absolute -top-[98px] left-8 z-10 w-28" />
          <div className="rounded-3xl border border-linea bg-noche-700 px-8 py-14 text-center md:px-16 md:py-20">
            <h2 className="mx-auto max-w-2xl text-3xl font-semibold md:text-5xl">El visor ya está en tu bolsillo</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-tenue">
              Instala PandaVR en tu PC y en tu celular, y entra a SteamVR esta tarde.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Boton href="/descargar">Descargar gratis</Boton>
              <Boton href="/precios" variante="secundario">
                Ver precios
              </Boton>
            </div>
          </div>
        </Revelar>
      </div>
    </section>
  );
}
