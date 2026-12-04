import type { Metadata } from "next";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import FormSoporte from "@/components/FormSoporte";
import { obtenerIdioma } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await obtenerIdioma()).t.soporte.titulo };
}

export default async function Soporte() {
  const { t } = await obtenerIdioma();
  return (
    <>
      <EncabezadoPagina titulo={t.soporte.titulo} descripcion={t.soporte.descripcion} />
      <section className="pb-24 pt-4">
        <div className="relative mx-auto max-w-6xl px-6 md:px-8">
          <FormSoporte />
        </div>
      </section>
    </>
  );
}
