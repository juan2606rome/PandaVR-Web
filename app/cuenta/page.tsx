import type { Metadata } from "next";
import { Suspense } from "react";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import CuentaPanel from "@/components/CuentaPanel";

export const metadata: Metadata = { title: "Mi cuenta" };

export default function Cuenta() {
  return (
    <>
      <EncabezadoPagina titulo="Mi cuenta" descripcion="Tu plan, tus dispositivos y tus ajustes de privacidad." />
      <section className="seccion-crema bg-crema pb-24 pt-4 text-tinta-crema">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <Suspense fallback={<p className="text-tenue-crema">Cargando…</p>}>
              <CuentaPanel />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
