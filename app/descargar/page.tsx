import type { Metadata } from "next";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import DescargasPanel from "@/components/DescargasPanel";

export const metadata: Metadata = { title: "Descargar" };

export default function Descargar() {
  return (
    <>
      <EncabezadoPagina titulo="Descargar PandaVR" descripcion="Instala la parte de Windows en tu PC y la app de Android en tu celular." />
      <section className="seccion-crema bg-crema pb-24 pt-4 text-tinta-crema">
        <div className="mx-auto max-w-6xl px-6">
          <DescargasPanel />
        </div>
      </section>
    </>
  );
}
