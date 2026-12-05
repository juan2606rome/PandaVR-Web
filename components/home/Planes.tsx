import Link from "next/link";
import Boton from "../Boton";
import BotonComprar from "../BotonComprar";
import Revelar from "../Revelar";
import type { Diccionario } from "@/lib/i18n/es";
import { obtenerIdioma } from "@/lib/i18n";

export default async function Planes({ titulo }: { titulo?: string }) {
  const { t } = await obtenerIdioma();
  const { lista: planes, comparacion } = t.planes;
  return (
    <div className="mx-auto max-w-[1200px] px-6 md:px-8">
      <Revelar>
        <h2 className="t-seccion max-w-2xl">{titulo ?? t.planes.titulo}</h2>
        <p className="mt-4 max-w-xl text-lg text-suave">{t.planes.texto}</p>
      </Revelar>
      <div className="mt-10 grid gap-6 md:grid-cols-2 md:items-stretch">
        {planes.map((p, i) => (
          <Revelar key={p.id} desde={i ? "derecha" : "izquierda"} retraso={i * 0.1} className="h-full">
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
                {p.destacado ? t.planes.destacado : t.planes.gratis}
              </p>
              {p.destacado && (
                <p className="mt-4 text-sm text-suave">
                  {t.planes.precioAnticipado}{" "}
                  <Link href="/reembolsos" className="enlace">
                    {t.planes.reembolso}
                  </Link>
                </p>
              )}
              <div className="mt-8">
                {p.destacado ? (
                  <BotonComprar variante="primario" />
                ) : (
                  <Boton href="/registro" variante="secundario" className="w-full">
                    {t.planes.crearGratis}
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
            <caption className="sr-only">{t.planes.caption}</caption>
            <thead>
              <tr className="border-b border-linea text-sm text-tenue">
                <th scope="col" className="px-6 py-4 font-medium">{t.planes.queIncluye}</th>
                <th scope="col" className="w-36 px-4 py-4 font-medium">{t.planes.colGratis}</th>
                <th scope="col" className="w-36 px-4 py-4 font-medium text-acento-texto">{t.planes.colPremium}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-linea">
              {comparacion.map((c) => (
                <tr key={c.fila}>
                  <th scope="row" className="px-6 py-3 text-base font-normal">{c.fila}</th>
                  <td className="px-4 py-3"><Celda v={c.gratis} t={t} /></td>
                  <td className="px-4 py-3"><Celda v={c.premium} t={t} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Revelar>
    </div>
  );
}

function Celda({ v, t }: { v: boolean | string; t: Diccionario }) {
  if (typeof v === "string") return <span className="text-sm text-suave">{v}</span>;
  return v ? (
    <>
      <svg viewBox="0 0 24 24" className="text-acento-texto" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
      <span className="sr-only">{t.planes.incluido}</span>
    </>
  ) : (
    <>
      <span aria-hidden="true" className="text-tenue">—</span>
      <span className="sr-only">{t.planes.noIncluido}</span>
    </>
  );
}
