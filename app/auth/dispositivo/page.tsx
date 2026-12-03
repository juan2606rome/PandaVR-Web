import type { Metadata } from "next";
import { Suspense } from "react";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import DispositivoPanel from "@/components/DispositivoPanel";

export const metadata: Metadata = { title: "Vincular dispositivo", robots: { index: false } };

export default function Dispositivo() {
  return (
    <>
      <EncabezadoPagina titulo="Vincular dispositivo" descripcion="Inicia sesión en la app de PandaVR desde tu navegador." />
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <Suspense fallback={<p className="text-suave">Cargando…</p>}>
            <DispositivoPanel />
          </Suspense>
        </div>
      </section>
    </>
  );
}
