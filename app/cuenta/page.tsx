import type { Metadata } from "next";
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
            <CuentaPanel />
          </div>
        </div>
      </section>
    </>
  );
}
