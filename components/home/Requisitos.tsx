import Icono from "../Icono";
import Punto from "../Punto";
import Revelar from "../Revelar";
import { obtenerIdioma } from "@/lib/i18n";

function Lista({ titulo, icono, items }: { titulo: string; icono: "pc" | "celular"; items: string[] }) {
  return (
    <div className="panel h-full p-8">
      <h3 className="t-tarjeta flex items-center gap-3">
        <Icono nombre={icono} tamaño={20} className="text-acento-fuerte" />
        {titulo}
      </h3>
      <ul className="mt-6 space-y-3">
        {items.map((t) => (
          <li key={t} className="flex gap-3">
            <Punto className="mt-2" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function Requisitos() {
  const { t } = await obtenerIdioma();
  const requisitos = t.requisitos;
  return (
    <section id="requisitos" className="scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <Revelar>
          <h2 className="t-seccion max-w-2xl">{requisitos.titulo}</h2>
          <p className="mt-4 max-w-xl text-lg text-suave">{requisitos.texto}</p>
        </Revelar>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Revelar desde="izquierda" className="h-full">
            <Lista titulo={requisitos.enPc} icono="pc" items={requisitos.pc} />
          </Revelar>
          <Revelar desde="derecha" retraso={0.1} className="h-full">
            <Lista titulo={requisitos.enCelular} icono="celular" items={requisitos.celular} />
          </Revelar>
        </div>
      </div>
    </section>
  );
}
