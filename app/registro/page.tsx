import type { Metadata } from "next";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import FormAuth from "@/components/FormAuth";
import { obtenerIdioma } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await obtenerIdioma()).t.auth.registroTitulo };
}

/** Solo se aceptan rutas internas como destino, para evitar redirecciones abiertas. */
function rutaSegura(v: string | string[] | undefined) {
  return typeof v === "string" && v.startsWith("/") && !v.startsWith("//") ? v : undefined;
}

export default async function Registro({ searchParams }: PageProps<"/registro">) {
  const siguiente = rutaSegura((await searchParams).next);
  const { t } = await obtenerIdioma();
  return (
    <>
      <EncabezadoPagina titulo={t.auth.registroTitulo} descripcion={t.auth.registroDescripcion} />
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <FormAuth modo="registro" siguiente={siguiente} />
        </div>
      </section>
    </>
  );
}
