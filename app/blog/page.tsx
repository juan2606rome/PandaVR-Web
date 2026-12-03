import type { Metadata } from "next";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import Mascota from "@/components/Mascota";

export const metadata: Metadata = { title: "Blog" };

// Cuando haya entradas: llenar este arreglo (o leerlas de MDX / Supabase).
const entradas: { slug: string; titulo: string; resumen: string; fecha: string }[] = [];

export default function Blog() {
  return (
    <>
      <EncabezadoPagina titulo="Blog" descripcion="Novedades, guías y notas de desarrollo de PandaVR." />
      <section className="seccion-crema bg-crema pb-24 pt-20 text-tinta-crema">
        <div className="mx-auto max-w-6xl px-6">
          {entradas.length === 0 ? (
            <div className="relative max-w-xl">
              <Mascota pose="sentado" className="absolute -top-[98px] right-8 z-10 w-28" />
              <div className="rounded-3xl border border-borde-crema bg-papel p-8">
                <h2 className="text-2xl font-semibold">Aún no hay entradas</h2>
                <p className="mt-3 text-tenue-crema">Publicaremos aquí las novedades y guías de uso.</p>
              </div>
            </div>
          ) : (
            <ul className="grid gap-6 md:grid-cols-2">
              {entradas.map((e) => (
                <li key={e.slug} className="rounded-3xl border border-borde-crema bg-papel p-8">
                  <h2 className="text-2xl font-semibold">{e.titulo}</h2>
                  <p className="mt-2 text-tenue-crema">{e.resumen}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
