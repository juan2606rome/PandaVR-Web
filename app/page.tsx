import Hero from "@/components/home/Hero";
import Pasos from "@/components/home/Pasos";
import Funciones from "@/components/home/Funciones";
import PanelPc from "@/components/home/PanelPc";
import Privacidad from "@/components/home/Privacidad";
import Requisitos from "@/components/home/Requisitos";
import Planes from "@/components/home/Planes";
import Faq from "@/components/home/Faq";
import Ola from "@/components/Ola";
import Cta from "@/components/home/Cta";
import { obtenerIdioma } from "@/lib/i18n";

export default async function Inicio({ searchParams }: PageProps<"/">) {
  const eliminada = (await searchParams).cuenta === "eliminada";
  const { t } = await obtenerIdioma();
  return (
    <>
      {eliminada && (
        <div className="px-6 pt-24">
          <p role="status" className="panel mx-auto max-w-xl p-4 text-center">
            {t.eliminar.hecho}
          </p>
        </div>
      )}
      <Hero />
      <Pasos />
      <Ola sentido="entra" />
      <Funciones />
      <Ola sentido="sale" />
      <PanelPc />
      <Privacidad />
      <Requisitos />
      <Ola sentido="entra" />
      <section id="precios" className="oscuro fondo-oscuro scroll-mt-16 py-14 md:py-20">
        <Planes />
      </section>
      <Ola sentido="sale" />
      <Faq />
      <Cta />
    </>
  );
}
