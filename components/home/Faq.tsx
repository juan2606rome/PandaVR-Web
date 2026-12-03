import Revelar from "../Revelar";
import Icono from "../Icono";
import { faq } from "@/lib/datos";

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 md:px-8 lg:grid-cols-[1fr_1.6fr]">
        <Revelar>
          <h2 className="t-seccion">Preguntas frecuentes</h2>
        </Revelar>
        <Revelar retraso={0.06}>
          <div className="panel divide-y divide-linea px-6">
            {faq.map((q) => (
              <details key={q.p} className="group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {q.p}
                  <Icono nombre="mas" className="text-acento-fuerte transition-transform duration-200 ease-salida group-open:rotate-45" />
                </summary>
                <p className="pb-6 pr-10 text-suave">{q.r}</p>
              </details>
            ))}
          </div>
        </Revelar>
      </div>
    </section>
  );
}
