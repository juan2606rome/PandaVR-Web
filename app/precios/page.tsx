import type { Metadata } from "next";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import Planes from "@/components/home/Planes";
import Faq from "@/components/home/Faq";
import { obtenerIdioma } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await obtenerIdioma();
  return { title: t.precios.titulo, description: t.precios.meta };
}

export default async function Precios() {
  const { t } = await obtenerIdioma();
  return (
    <>
      <EncabezadoPagina titulo={t.precios.titulo} descripcion={t.precios.descripcion} />
      <section className="pb-14 pt-4 md:pb-20">
        <Planes titulo={t.planes.tituloPrecios} />
      </section>
      <Faq />
    </>
  );
}
