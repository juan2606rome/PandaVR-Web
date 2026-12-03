import Cintas from "@/components/Cinta";
import Ola from "@/components/Ola";
import Hero from "@/components/home/Hero";
import Pasos from "@/components/home/Pasos";
import Funciones from "@/components/home/Funciones";
import Requisitos from "@/components/home/Requisitos";
import Planes from "@/components/home/Planes";
import Faq from "@/components/home/Faq";
import Cta from "@/components/home/Cta";

export default function Inicio() {
  return (
    <>
      <Hero />
      {/* Dos cintas cruzadas sobre la ola entre el hero y la sección crema */}
      <div className="relative overflow-x-clip">
        <Ola fondo="bg-noche-900" relleno="fill-crema" />
        <Cintas
          className="absolute inset-x-0 top-1/2 -translate-y-1/2"
          bandas={[
            { texto: "Tu celular es tu visor VR", color: "cian", velocidad: 56 },
            { texto: "6DoF · SteamVR · ALVR · ping-pong", color: "ambar", velocidad: 64, reversa: true },
          ]}
        />
      </div>
      <Pasos />
      <Ola fondo="bg-crema" relleno="fill-noche-900" />
      <Funciones />
      <Ola fondo="bg-noche-900" relleno="fill-crema" />
      <Requisitos />
      <Ola fondo="bg-crema" relleno="fill-noche-900" />
      <section id="precios" className="scroll-mt-24 bg-noche-900 pb-24 pt-8 md:pb-32">
        <Planes />
      </section>
      <Ola fondo="bg-noche-900" relleno="fill-crema" />
      <Faq />
      <div className="relative overflow-x-clip">
        <Ola fondo="bg-crema" relleno="fill-noche-900" />
        <Cintas
          className="absolute inset-x-0 top-1/2 -translate-y-1/2"
          bandas={[{ texto: "Ponte el visor que ya tienes", color: "coral", velocidad: 60 }]}
        />
      </div>
      <Cta />
    </>
  );
}
