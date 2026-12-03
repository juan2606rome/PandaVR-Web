import Boton from "../Boton";
import Revelar from "../Revelar";
import HeroVisual from "./HeroVisual";

const compatible = ["SteamVR", "ALVR", "Windows 10/11", "Android 8+"];

export default function Hero() {
  return (
    <section className="flex pb-12 pt-28 md:pb-16 lg:pt-32">
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 px-6 md:px-8 lg:grid-cols-[4.2fr_7.8fr] lg:gap-6">
        <div>
          <Revelar>
            <h1 className="t-hero max-w-xl">Tu celular es tu visor VR</h1>
          </Revelar>
          <Revelar retraso={0.06}>
            <p className="mt-6 max-w-xl text-lg text-suave">
              Juega SteamVR en tu PC por Wi-Fi con el celular que ya tienes. Mandos con otro celular o con pelotas de ping-pong.
            </p>
          </Revelar>
          <Revelar retraso={0.12}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Boton href="/descargar">Descargar gratis</Boton>
              <Boton href="/#como-funciona" variante="secundario">
                Ver cómo funciona
              </Boton>
            </div>
            <div className="mt-8">
              <p className="text-sm text-tenue">Funciona con</p>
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
