import Boton from "../Boton";
import Revelar from "../Revelar";

export default function Cta() {
  return (
    <section className="pb-16 md:pb-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <Revelar>
          <div className="panel panel-fuerte flex flex-col gap-8 p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div className="max-w-xl">
              <h2 className="t-seccion">El visor ya está en tu bolsillo</h2>
              <p className="mt-4 text-lg text-suave">Instala PandaVR en tu PC y en tu celular, y entra a SteamVR esta tarde.</p>
            </div>
            <div className="flex flex-wrap gap-3">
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
