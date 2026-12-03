import type { Metadata } from "next";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import DescargasPanel from "@/components/DescargasPanel";
import { obtenerIdioma } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await obtenerIdioma()).t.comun.descargar };
}

export default async function Descargar() {
  const { t } = await obtenerIdioma();
  return (
    <>
      <EncabezadoPagina titulo={t.descargas.titulo} descripcion={t.descargas.descripcion} />
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <DescargasPanel />
        </div>
      </section>
    </>
  );
}
