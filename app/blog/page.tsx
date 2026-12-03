import type { Metadata } from "next";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import { obtenerIdioma } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await obtenerIdioma()).t.blog.titulo };
}

// Cuando haya entradas: llenar este arreglo (o leerlas de MDX / Supabase).
const entradas: { slug: string; titulo: string; resumen: string; fecha: string }[] = [];

export default async function Blog() {
  const { t } = await obtenerIdioma();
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
              {entradas.map((e) => (
                <li key={e.slug} className="panel p-8">
                  <h2 className="t-tarjeta">{e.titulo}</h2>
                  <p className="mt-2 text-suave">{e.resumen}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
