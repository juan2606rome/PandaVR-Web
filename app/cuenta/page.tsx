import type { Metadata } from "next";
import { Suspense } from "react";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import CuentaPanel from "@/components/CuentaPanel";
import { obtenerIdioma } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await obtenerIdioma()).t.cuenta.titulo };
}

export default async function Cuenta() {
  const { t } = await obtenerIdioma();
  return (
    <>
      <EncabezadoPagina titulo={t.cuenta.titulo} descripcion={t.cuenta.descripcion} />
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <div className="max-w-3xl">
            <Suspense fallback={<p className="text-suave">{t.comun.cargando}</p>}>
              <CuentaPanel />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
