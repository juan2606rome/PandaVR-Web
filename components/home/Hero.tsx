import Boton from "../Boton";
import Revelar from "../Revelar";
import HeroVisual from "./HeroVisual";
import { obtenerIdioma } from "@/lib/i18n";

const compatible = ["SteamVR", "ALVR", "Windows 10/11", "Android 8+"];

export default async function Hero() {
  const { t } = await obtenerIdioma();
  return (
    <section className="flex pb-12 pt-28 md:pb-16 lg:pt-32">
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 px-6 md:px-8 lg:grid-cols-[4.2fr_7.8fr] lg:gap-6">
        <div>
          <Revelar>
            <p className="mb-5 inline-flex rounded-full border border-acento/30 bg-acento/10 px-3 py-1 text-sm font-medium text-acento-fuerte">
              {t.hero.accesoAnticipado}
            </p>
            <h1 className="t-hero max-w-xl">{t.hero.titulo}</h1>
          </Revelar>
          <Revelar retraso={0.06}>
            <p className="mt-6 max-w-xl text-lg text-suave">
              {t.hero.texto}
            </p>
          </Revelar>
          <Revelar retraso={0.12}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Boton href="/descargar">{t.hero.descargar}</Boton>
              <Boton href="/#como-funciona" variante="secundario">
                {t.hero.verComo}
              </Boton>
            </div>
            <div className="mt-8">
              <p className="text-sm text-tenue">{t.hero.funcionaCon}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {compatible.map((c) => (
                  <li key={c} className="rounded-full border border-white/80 bg-white/60 px-3 py-1 text-sm text-suave shadow-ventana">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Revelar>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
