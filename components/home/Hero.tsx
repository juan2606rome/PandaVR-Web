import Boton from "../Boton";
import EscenaMascota from "./EscenaMascota";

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
        <EscenaMascota />
      </div>
    </section>
  );
}
