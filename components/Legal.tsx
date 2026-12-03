import EncabezadoPagina from "./EncabezadoPagina";
import { sitio } from "@/lib/datos";

/** Plantilla de páginas legales: texto legible (máx. ~70 caracteres por línea). */
export default function Legal({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <>
      <EncabezadoPagina titulo={titulo} descripcion={`Última actualización: ${sitio.actualizacionLegal}. Borrador pendiente de revisión legal.`} />
      <section className="seccion-crema bg-crema pb-24 pt-8 text-tinta-crema">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-[70ch] space-y-5 text-lg [&_a]:text-cian-profundo [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-12 [&_h2]:scroll-mt-28 [&_h2]:text-2xl [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
