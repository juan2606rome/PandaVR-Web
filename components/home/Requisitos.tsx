import Icono from "../Icono";
import Punto from "../Punto";
import Revelar from "../Revelar";
import { requisitos } from "@/lib/datos";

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

export default function Requisitos() {
  return (
    <section id="requisitos" className="scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <Revelar>
          <h2 className="t-seccion max-w-2xl">Lo que necesitas</h2>
          <p className="mt-4 max-w-xl text-lg text-suave">Un PC, un celular y un soporte para visor.</p>
        </Revelar>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Revelar className="h-full">
            <Lista titulo="En tu PC" icono="pc" items={requisitos.pc} />
          </Revelar>
          <Revelar retraso={0.06} className="h-full">
            <Lista titulo="En tu celular" icono="celular" items={requisitos.celular} />
          </Revelar>
        </div>
      </div>
    </section>
  );
}
