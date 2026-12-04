import type { Metadata } from "next";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import FormClave from "@/components/FormClave";
import { obtenerIdioma } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await obtenerIdioma()).t.restablecer.titulo, robots: { index: false } };
}

export default async function Pagina() {
  const { t } = await obtenerIdioma();
  return (
    <>
      <EncabezadoPagina titulo={t.restablecer.titulo} descripcion={t.restablecer.descripcion} />
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <FormClave modo="restablecer" />
        </div>
      </section>
    </>
  );
}
