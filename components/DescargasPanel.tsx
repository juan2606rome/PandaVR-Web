"use client";

import Icono from "./Icono";
import RequiereSesion from "./RequiereSesion";
import { clasesBoton } from "./Boton";
import { descargas, planes } from "@/lib/datos";
import { obtenerLicencia } from "@/lib/pagos";

function Descarga({ icono, d }: { icono: "pc" | "celular"; d: { nombre: string; detalle: string; url: string | null } }) {
  return (
    <div className="flex flex-col rounded-3xl border border-borde-crema bg-papel p-8">
      <Icono nombre={icono} tamaño={28} className="text-cian-profundo" />
      <h3 className="mt-4 text-2xl font-semibold">{d.nombre}</h3>
      <p className="mt-1 text-tenue-crema">{d.detalle}</p>
      <div className="mt-8 flex-1" />
      {d.url ? (
        <a href={d.url} className={clasesBoton("oscuro")} download>
          <Icono nombre="descarga" />
          Descargar
        </a>
      ) : (
        <>
          <button type="button" aria-disabled="true" className={clasesBoton("oscuro")}>
            <Icono nombre="descarga" />
            Descargar
          </button>
          <p className="mt-3 text-sm text-tenue-crema">El instalador aún no está publicado. Te avisaremos aquí.</p>
        </>
      )}
    </div>
  );
}

export default function DescargasPanel() {
  return (
    <RequiereSesion motivo="Las descargas están ligadas a tu cuenta para activar tu licencia en la app.">
      {(sesion) => {
        const licencia = obtenerLicencia();
        const plan = planes.find((p) => p.id === licencia.plan)!;
        return (
          <div className="space-y-6">
            <div className="rounded-3xl border border-borde-crema bg-papel p-8">
              <h2 className="text-2xl font-semibold">Tu licencia</h2>
              <p className="mt-3 text-tenue-crema">
                Sesión iniciada como <strong className="font-medium text-tinta-crema">{sesion.correo}</strong>.
              </p>
              <p className="mt-4 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-crema-2 px-4 py-1 font-medium">Plan {plan.nombre}</span>
                {licencia.plan === "gratis" && (
                  <a href="/precios" className="text-cian-profundo underline underline-offset-2">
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
      }}
    </RequiereSesion>
  );
}
