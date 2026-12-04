import Revelar from "../Revelar";
import { IlustracionCelular, IlustracionInstalador, IlustracionVisor } from "./PasosIlustraciones";
import { obtenerIdioma } from "@/lib/i18n";

const ilustraciones = [IlustracionInstalador, IlustracionCelular, IlustracionVisor];

export default async function Pasos() {
  const { t } = await obtenerIdioma();
  const pasos = t.pasos.lista;
  return (
    <section id="como-funciona" className="scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <Revelar>
          <h2 className="t-seccion max-w-2xl">{t.pasos.titulo}</h2>
        </Revelar>
        <ol className="mt-10 md:grid md:grid-cols-3 md:gap-8">
          {pasos.map((p, i) => {
            const Ilustracion = ilustraciones[i];
            return (
              <li key={p.titulo} className="relative pb-16 last:pb-0 md:flex md:flex-col md:pb-0">
                {i < pasos.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-4 top-4 w-px bg-linea-fuerte md:bottom-auto md:h-px md:w-[calc(100%+2rem)]"
                  />
                )}
                <Revelar desde={(["izquierda", "escala", "derecha"] as const)[i]} retraso={i * 0.1} className="md:flex md:flex-1 md:flex-col">
                  <div className="relative flex size-8 items-center justify-center rounded-full bg-white text-sm font-semibold text-acento-fuerte shadow-ventana tabular-nums">
                    {i + 1}
                  </div>
                  <div className="ml-12 -mt-[1.85rem] md:ml-0 md:mt-5 md:flex md:flex-1 md:flex-col">
                    <h3 className="t-tarjeta">{p.titulo}</h3>
                    <p className="mt-3 text-suave">{p.texto}</p>
                    <div className="mt-6 md:mt-auto md:pt-6">
                      <Ilustracion />
                    </div>
                  </div>
                </Revelar>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
