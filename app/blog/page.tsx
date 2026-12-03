import type { Metadata } from "next";
import EncabezadoPagina from "@/components/EncabezadoPagina";

export const metadata: Metadata = { title: "Blog" };

// Cuando haya entradas: llenar este arreglo (o leerlas de MDX / Supabase).
const entradas: { slug: string; titulo: string; resumen: string; fecha: string }[] = [];

export default function Blog() {
  return (
    <>
      <EncabezadoPagina titulo="Blog" descripcion="Novedades, guías y notas de desarrollo de PandaVR." />
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          {entradas.length === 0 ? (
            <div className="max-w-xl panel p-8">
              <h2 className="t-tarjeta">Aún no hay entradas</h2>
              <p className="mt-3 text-suave">Publicaremos aquí las novedades y guías de uso.</p>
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
