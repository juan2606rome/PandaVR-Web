import Boton from "../Boton";
import BotonComprar from "../BotonComprar";
import Icono from "../Icono";
import Mascota from "../Mascota";
import Revelar from "../Revelar";
import { planes } from "@/lib/datos";

export default function Planes({ titulo = "Empieza gratis, paga una sola vez" }: { titulo?: string }) {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <Revelar>
        <h2 className="max-w-2xl text-3xl font-semibold md:text-5xl">{titulo}</h2>
        <p className="mt-4 max-w-xl text-lg text-tenue">Sin suscripciones. El plan Premium se paga una vez y es tuyo.</p>
      </Revelar>
      <div className="mt-24 grid gap-8 md:grid-cols-2 md:items-stretch">
        {planes.map((p, i) => (
          <Revelar key={p.id} retraso={i * 0.1} className="relative">
            {p.destacado && (
              <Mascota pose="sentado" className="absolute -top-[98px] right-8 z-10 w-28" />
            )}
            <article
              className={`flex h-full flex-col rounded-3xl p-8 ${
                p.destacado
                  ? "seccion-crema bg-crema text-tinta-crema"
                  : "border border-linea bg-noche-700 text-tinta"
              }`}
            >
              <h3 className="text-2xl font-semibold">{p.nombre}</h3>
              <p className={`mt-1 ${p.destacado ? "text-tenue-crema" : "text-tenue"}`}>{p.resumen}</p>
              <p className="mt-8 flex items-baseline gap-2">
                <span className="font-display text-6xl font-semibold tabular-nums">
                  {p.precio === 0 ? "0" : p.precio}
                </span>
                <span className={p.destacado ? "text-tenue-crema" : "text-tenue"}>USD, {p.tipoPago}</span>
              </p>
              <ul className="mt-8 flex-1 space-y-3">
                {p.incluye.map((t) => (
                  <li key={t} className="flex gap-3">
                    <Icono nombre="check" className={`mt-1 ${p.destacado ? "text-cian-profundo" : "text-cian"}`} />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                {p.destacado ? (
                  <BotonComprar />
                ) : (
                  <Boton href="/registro" variante="secundario" className="w-full">
                    Crear cuenta gratis
                  </Boton>
                )}
              </div>
            </article>
          </Revelar>
        ))}
      </div>
    </div>
  );
}
