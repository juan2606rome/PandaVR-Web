import EncabezadoPagina from "./EncabezadoPagina";
import { obtenerIdioma } from "@/lib/i18n";

/** Plantilla de páginas legales: texto legible (máx. ~70 caracteres por línea). */
export default async function Legal({ titulo, actualizacion, children }: { titulo: string; actualizacion?: string; children: React.ReactNode }) {
  const { t } = await obtenerIdioma();
  return (
    <>
      <EncabezadoPagina titulo={titulo} descripcion={actualizacion ?? t.legal.actualizacion} />
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <div className="panel max-w-3xl space-y-5 p-6 text-suave md:p-12 [&_a]:text-acento-fuerte [&_a]:underline [&_a]:decoration-acento-fuerte/35 [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:scroll-mt-24 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-tinta [&_li]:relative [&_li]:pl-5 [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-2.5 [&_li]:before:size-2 [&_li]:before:rounded-full [&_li]:before:bg-acento [&_strong]:font-medium [&_strong]:text-tinta [&_ul]:space-y-2">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
