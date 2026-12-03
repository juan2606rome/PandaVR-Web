import Icono from "../Icono";
import Revelar from "../Revelar";
import { requisitos } from "@/lib/datos";

function Lista({ titulo, icono, items }: { titulo: string; icono: "pc" | "celular"; items: string[] }) {
  return (
    <div className="rounded-3xl border border-borde-crema bg-papel p-8">
      <h3 className="flex items-center gap-3 text-2xl font-semibold">
        <Icono nombre={icono} tamaño={24} className="text-cian-profundo" />
        {titulo}
      </h3>
      <ul className="mt-6 space-y-3">
        {items.map((t) => (
          <li key={t} className="flex gap-3">
            <Icono nombre="check" className="mt-1 text-cian-profundo" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Requisitos() {
  return (
    <section id="requisitos" className="seccion-crema scroll-mt-24 bg-crema py-20 text-tinta-crema md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Revelar>
          <h2 className="max-w-2xl text-3xl font-semibold md:text-5xl">Lo que necesitas</h2>
          <p className="mt-4 max-w-xl text-lg text-tenue-crema">Un PC, un celular y un soporte para visor.</p>
        </Revelar>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Revelar>
            <Lista titulo="En tu PC" icono="pc" items={requisitos.pc} />
          </Revelar>
          <Revelar retraso={0.1}>
            <Lista titulo="En tu celular" icono="celular" items={requisitos.celular} />
          </Revelar>
        </div>
      </div>
    </section>
  );
}
