import type { Metadata } from "next";
import { Suspense } from "react";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import DispositivoPanel from "@/components/DispositivoPanel";

export const metadata: Metadata = { title: "Vincular dispositivo", robots: { index: false } };

export default function Dispositivo() {
  return (
    <>
      <EncabezadoPagina titulo="Vincular dispositivo" descripcion="Inicia sesión en la app de PandaVR desde tu navegador." />
      <section className="seccion-crema bg-crema pb-24 pt-4 text-tinta-crema">
        <div className="mx-auto max-w-6xl px-6">
          <Suspense fallback={<p className="text-tenue-crema">Cargando…</p>}>
            <DispositivoPanel />
          </Suspense>
        </div>
      </section>
    </>
  );
}
