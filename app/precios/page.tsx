import type { Metadata } from "next";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import Planes from "@/components/home/Planes";
import Faq from "@/components/home/Faq";
import Ola from "@/components/Ola";

export const metadata: Metadata = {
  title: "Precios",
  description: "PandaVR es gratis para empezar. Premium cuesta unos 3 USD, pago único y sin suscripción.",
};

export default function Precios() {
  return (
    <>
      <EncabezadoPagina titulo="Precios" descripcion="Un plan gratis para probar y un plan Premium de pago único." ola={false} />
      <section className="bg-noche-900 pb-24 pt-4 md:pb-32">
        <Planes titulo="Elige tu plan" />
      </section>
      <Ola fondo="bg-noche-900" relleno="fill-crema" />
      <Faq />
    </>
  );
}
