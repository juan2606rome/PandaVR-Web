import type { Metadata } from "next";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import FormAuth from "@/components/FormAuth";

export const metadata: Metadata = { title: "Iniciar sesión" };

/** Solo se aceptan rutas internas como destino, para evitar redirecciones abiertas. */
function rutaSegura(v: string | string[] | undefined) {
  return typeof v === "string" && v.startsWith("/") && !v.startsWith("//") ? v : undefined;
}

export default async function IniciarSesion({ searchParams }: PageProps<"/iniciar-sesion">) {
  const siguiente = rutaSegura((await searchParams).siguiente);
  return (
    <>
      <EncabezadoPagina titulo="Iniciar sesión" descripcion="Entra para descargar PandaVR y gestionar tu licencia." />
      <section className="seccion-crema bg-crema pb-24 pt-4 text-tinta-crema">
        <div className="mx-auto max-w-6xl px-6">
          <FormAuth modo="entrar" siguiente={siguiente} />
        </div>
      </section>
    </>
  );
}
