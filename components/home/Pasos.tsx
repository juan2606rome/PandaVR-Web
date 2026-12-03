import Mascota from "../Mascota";
import Revelar from "../Revelar";
import { pasos } from "@/lib/datos";

export default function Pasos() {
  return (
    <section id="como-funciona" className="seccion-crema scroll-mt-24 bg-crema py-20 text-tinta-crema md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Revelar>
          <h2 className="max-w-2xl text-3xl font-semibold md:text-5xl">Cómo funciona, en tres pasos</h2>
        </Revelar>
        <ol className="mt-28 grid gap-x-6 gap-y-24 md:mt-32 md:grid-cols-3">
          {pasos.map((p, i) => (
            <Revelar key={p.titulo} retraso={i * 0.1} className="relative">
              {i === 1 && <Mascota pose="sentado" className="absolute -top-[98px] right-6 z-10 w-28" />}
              <li className="h-full rounded-3xl border border-borde-crema bg-papel p-8">
                <span className="font-display text-6xl font-semibold tabular-nums text-cian-profundo" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="mt-6 text-2xl font-semibold">{p.titulo}</h3>
                <p className="mt-3 text-tenue-crema">{p.texto}</p>
              </li>
            </Revelar>
          ))}
        </ol>
      </div>
    </section>
  );
}
