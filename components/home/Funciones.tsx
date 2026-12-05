"use client";

import Revelar from "../Revelar";
import Icono from "../Icono";
import { useIdioma } from "@/lib/i18n/cliente";

const iconos = ["movimiento", "rayo", "mando", "pelota", "pc"] as const;

export default function Funciones() {
  const { t } = useIdioma();

  return (
    <section id="funciones" className="scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <Revelar>
          <h2 className="t-seccion max-w-2xl">{t.funciones.titulo}</h2>
        </Revelar>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {t.funciones.bloques.map((b, i) => (
            <li key={b.titulo} className={i < 3 ? "lg:col-span-2" : i === 4 ? "md:col-span-2 lg:col-span-3" : "lg:col-span-3"}>
              <Revelar retraso={i * 0.08} className="h-full">
                <article className="h-full rounded-3xl border border-linea bg-white p-7 shadow-ventana">
                  <span className="grid size-12 place-items-center rounded-2xl bg-acento/10 text-acento-fuerte">
                    <Icono nombre={iconos[i]} tamaño={24} />
                  </span>
                  <h3 className="t-tarjeta mt-5">
                    {b.titulo}
                    {b.experimental && (
                      <span className="ml-2 rounded-full border border-acento/30 bg-acento/10 px-2 py-0.5 align-middle text-xs font-medium text-acento-fuerte">
                        {t.funciones.experimental}
                      </span>
                    )}
                  </h3>
                  <p className="mt-2 text-suave">{b.texto}</p>
                </article>
              </Revelar>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
