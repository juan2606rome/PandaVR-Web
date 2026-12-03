import Revelar from "../Revelar";
import Icono from "../Icono";
import { faq } from "@/lib/datos";

export default function Faq() {
  return (
    <section id="faq" className="seccion-crema scroll-mt-24 bg-crema py-20 text-tinta-crema md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.6fr]">
        <Revelar>
          <h2 className="text-3xl font-semibold md:text-5xl">Preguntas frecuentes</h2>
        </Revelar>
        <Revelar retraso={0.1}>
          <div className="divide-y divide-borde-crema border-y border-borde-crema">
            {faq.map((q) => (
              <details key={q.p} className="group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {q.p}
                  <Icono nombre="mas" className="transition-transform duration-200 group-open:rotate-45" />
                </summary>
                <p className="pb-6 pr-10 text-tenue-crema">{q.r}</p>
              </details>
            ))}
          </div>
        </Revelar>
      </div>
    </section>
  );
}
