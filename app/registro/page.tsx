import type { Metadata } from "next";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import FormAuth from "@/components/FormAuth";

export const metadata: Metadata = { title: "Crear cuenta" };

/** Solo se aceptan rutas internas como destino, para evitar redirecciones abiertas. */
function rutaSegura(v: string | string[] | undefined) {
  return typeof v === "string" && v.startsWith("/") && !v.startsWith("//") ? v : undefined;
}

export default async function Registro({ searchParams }: PageProps<"/registro">) {
  const siguiente = rutaSegura((await searchParams).siguiente);
  return (
    <>
      <EncabezadoPagina titulo="Crear cuenta" descripcion="Una cuenta gratis para descargar PandaVR y activar tu licencia." />
      <section className="seccion-crema bg-crema pb-24 pt-4 text-tinta-crema">
        <div className="mx-auto max-w-6xl px-6">
          <FormAuth modo="registro" siguiente={siguiente} />
        </div>
      </section>
    </>
  );
}
