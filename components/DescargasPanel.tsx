"use client";

import Icono from "./Icono";
import RequiereSesion from "./RequiereSesion";
import { clasesBoton } from "./Boton";
import { descargas, planes } from "@/lib/datos";
import { usePlan, type Sesion } from "@/lib/auth";

function Descarga({ icono, d }: { icono: "pc" | "celular"; d: { nombre: string; detalle: string; url: string | null } }) {
  return (
    <div className="flex flex-col panel p-8">
      <Icono nombre={icono} tamaño={24} className="text-acento-fuerte" />
      <h3 className="t-tarjeta mt-4">{d.nombre}</h3>
      <p className="mt-1 text-suave">{d.detalle}</p>
      <div className="mt-8 flex-1" />
      {d.url ? (
        <a href={d.url} className={clasesBoton("primario")} download>
          <Icono nombre="descarga" />
          Descargar
        </a>
      ) : (
        <>
          <button type="button" aria-disabled="true" className={clasesBoton("primario")}>
            <Icono nombre="descarga" />
            Descargar
          </button>
          <p className="mt-3 text-sm text-suave">El instalador aún no está publicado. Te avisaremos aquí.</p>
        </>
      )}
    </div>
  );
}

function Contenido({ sesion }: { sesion: Sesion }) {
  const { plan: id } = usePlan(sesion.id);
  const plan = planes.find((p) => p.id === id)!;
  return (
    <div className="space-y-6">
      <div className="panel p-8">
        <h2 className="t-tarjeta">Tu licencia</h2>
        <p className="mt-3 text-suave">
          Sesión iniciada como <strong className="font-medium text-tinta">{sesion.correo}</strong>.
        </p>
        <p className="mt-4 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-hundido px-3 py-1 text-sm font-medium">Plan {plan.nombre}</span>
          {id === "gratis" && (
            <a href="/precios" className="enlace">
              Pasar a Premium
            </a>
          )}
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Descarga icono="pc" d={descargas.windows} />
        <Descarga icono="celular" d={descargas.android} />
      </div>
    </div>
  );
}

export default function DescargasPanel() {
  return (
    <RequiereSesion motivo="Las descargas están ligadas a tu cuenta para activar tu licencia en la app.">
      {(sesion) => <Contenido sesion={sesion} />}
    </RequiereSesion>
  );
}
