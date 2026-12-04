import Boton from "../Boton";
import Revelar from "../Revelar";
import { obtenerIdioma } from "@/lib/i18n";

export default async function Cta() {
  const { t } = await obtenerIdioma();
  return (
    <section className="pb-16 md:pb-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <Revelar desde="escala">
          <div className="panel panel-fuerte flex flex-col gap-8 p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div className="max-w-xl">
              <h2 className="t-seccion">{t.cta.titulo}</h2>
              <p className="mt-4 text-lg text-suave">{t.cta.texto}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Boton href="/descargar">{t.cta.descargar}</Boton>
              <Boton href="/precios" variante="secundario">
                {t.cta.precios}
              </Boton>
            </div>
          </div>
        </Revelar>
      </div>
    </section>
  );
}
