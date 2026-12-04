import type { Metadata } from "next";
import Link from "next/link";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import Revelar from "@/components/Revelar";
import { listarEntradas } from "@/lib/blog";
import { fechaLarga } from "@/lib/fecha";
import { obtenerIdioma } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await obtenerIdioma()).t.blog.titulo };
}

export default async function Blog() {
  const { idioma, t } = await obtenerIdioma();
  const entradas = listarEntradas(idioma);
  return (
    <>
      <EncabezadoPagina titulo={t.blog.titulo} descripcion={t.blog.descripcion} />
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          {entradas.length === 0 ? (
            <div className="max-w-xl panel p-8">
              <h2 className="t-tarjeta">{t.blog.vacioTitulo}</h2>
              <p className="mt-3 text-suave">{t.blog.vacioTexto}</p>
            </div>
          ) : (
            <ul className="grid gap-6 md:grid-cols-2">
              {entradas.map((e, i) => (
                <li key={e.slug}>
                  <Revelar desde={i % 2 ? "derecha" : "izquierda"} retraso={i * 0.1} className="h-full">
                    <Link href={`/blog/${e.slug}`} className="panel block h-full p-8">
                      <time dateTime={e.fecha} className="text-sm text-tenue">
                        {fechaLarga(e.fecha, idioma)}
                      </time>
                      <h2 className="t-tarjeta mt-2">{e.titulo}</h2>
                      <p className="mt-2 text-suave">{e.resumen}</p>
                    </Link>
                  </Revelar>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
