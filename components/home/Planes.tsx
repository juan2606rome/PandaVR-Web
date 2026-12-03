import Boton from "../Boton";
import BotonComprar from "../BotonComprar";
import Revelar from "../Revelar";
import { comparacion, planes } from "@/lib/datos";

export default function Planes({ titulo = "Empieza gratis, paga una sola vez" }: { titulo?: string }) {
  return (
    <div className="mx-auto max-w-[1200px] px-6 md:px-8">
      <Revelar>
        <h2 className="t-seccion max-w-2xl">{titulo}</h2>
        <p className="mt-4 max-w-xl text-lg text-suave">Sin suscripciones. El plan Premium se paga una vez y es tuyo.</p>
      </Revelar>
      <div className="mt-10 grid gap-6 md:grid-cols-2 md:items-stretch">
        {planes.map((p, i) => (
          <Revelar key={p.id} retraso={i * 0.06} className="h-full">
            <article
              className={`panel flex h-full flex-col p-7 ${p.destacado ? "panel-fuerte" : ""}`}
            >
              <h3 className="t-tarjeta">{p.nombre}</h3>
              <p className="mt-1 text-suave">{p.resumen}</p>
              <p className="mt-8 flex items-baseline gap-2">
                <span className="text-5xl font-semibold tracking-tight tabular-nums">{p.precio === 0 ? "0" : p.precio}</span>
                <span className="text-sm text-suave">USD, {p.tipoPago}</span>
              </p>
              <p className="mt-6 flex-1 text-suave">
                {p.destacado ? "Todo lo de Gratis, más lo que ves en la tabla." : "Puedes pasar a Premium cuando quieras, con un pago único."}
              </p>
              <div className="mt-8">
                {p.destacado ? (
                  <BotonComprar variante="primario" />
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
      <Revelar className="mt-6">
        <div className="panel overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left">
            <caption className="sr-only">Comparación entre el plan Gratis y el plan Premium</caption>
            <thead>
              <tr className="border-b border-linea text-sm text-tenue">
                <th scope="col" className="px-6 py-4 font-medium">Qué incluye</th>
                <th scope="col" className="w-36 px-4 py-4 font-medium">Gratis</th>
                <th scope="col" className="w-36 px-4 py-4 font-medium text-acento-texto">Premium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-linea">
              {comparacion.map((c) => (
                <tr key={c.fila}>
                  <th scope="row" className="px-6 py-3 text-base font-normal">{c.fila}</th>
                  <td className="px-4 py-3"><Celda v={c.gratis} /></td>
                  <td className="px-4 py-3"><Celda v={c.premium} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Revelar>
    </div>
  );
}

function Celda({ v }: { v: boolean | string }) {
  if (typeof v === "string") return <span className="text-sm text-suave">{v}</span>;
  return v ? (
    <>
      <svg viewBox="0 0 24 24" className="text-acento-texto" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
      <span className="sr-only">Incluido</span>
    </>
  ) : (
    <>
      <span aria-hidden="true" className="text-tenue">—</span>
      <span className="sr-only">No incluido</span>
    </>
  );
}
