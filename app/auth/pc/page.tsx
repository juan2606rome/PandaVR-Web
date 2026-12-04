import type { Metadata } from "next";
import { Suspense } from "react";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import PcPanel from "@/components/PcPanel";
import { obtenerIdioma } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await obtenerIdioma()).t.pc.titulo, robots: { index: false } };
}

export default async function Pc() {
  const { t } = await obtenerIdioma();
  return (
    <>
      <EncabezadoPagina titulo={t.pc.titulo} descripcion={t.pc.descripcion} />
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <Suspense fallback={<p className="text-suave">{t.comun.cargando}</p>}>
            <PcPanel />
          </Suspense>
        </div>
      </section>
    </>
  );
}
