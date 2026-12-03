"use client";

import { useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useScroll } from "motion/react";
import Revelar from "../Revelar";
import Punto from "../Punto";
import { escenas } from "./EscenasFunciones";
import { funciones as f } from "@/lib/datos";

const bloques = [f.seisDof, f.latencia, f.mandos, f.pelotas, f.steamvr] as const;

/** En móvil cada bloque lleva su escena debajo; se anima al entrar en pantalla. */
function EscenaMovil({ indice }: { indice: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const dentro = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const Escena = escenas[indice];
  return (
    <div ref={ref} className="mt-8 lg:hidden">
      <Escena activa={dentro} />
    </div>
  );
}

export default function Funciones() {
  const columna = useRef<HTMLDivElement>(null);
  const [activo, setActivo] = useState(0);
  const visible = useInView(columna, { margin: "-20% 0px -20% 0px" });
  const { scrollYProgress } = useScroll({ target: columna, offset: ["start center", "end center"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActivo(Math.min(bloques.length - 1, Math.max(0, Math.floor(v * bloques.length))));
  });

  return (
    <section id="funciones" className="oscuro fondo-oscuro scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <Revelar>
          <h2 className="t-seccion max-w-2xl">Lo que hace tu celular dentro de la realidad virtual</h2>
        </Revelar>

        <div className="mt-10 lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div ref={columna} className="space-y-16 lg:space-y-0">
            {bloques.map((b, i) => (
              <article
                key={b.titulo}
                className={`transition-opacity duration-300 lg:flex lg:min-h-[62vh] lg:items-center ${activo === i ? "" : "lg:opacity-75"}`}
              >
                <div className={`max-w-md transition-colors duration-300 lg:border-l-2 lg:pl-8 ${activo === i ? "lg:border-acento" : "lg:border-transparent"}`}>
                  <h3 className="t-bloque">{b.titulo}</h3>
                  <p className="mt-4 text-lg text-suave">{b.texto}</p>
                  {"puntos" in b && (
                    <ul className="mt-6 space-y-3">
                      {b.puntos.map((t) => (
                        <li key={t} className="flex gap-3 text-suave">
                          <Punto className="mt-2" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <EscenaMovil indice={i} />
                </div>
              </article>
            ))}
          </div>

          <div className="relative hidden lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[400/340]">
                {escenas.map((Escena, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0"
                    initial={{ opacity: i === 0 ? 1 : 0 }}
                    animate={{ opacity: activo === i ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden={activo !== i}
                  >
                    <Escena activa={visible && activo === i} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
