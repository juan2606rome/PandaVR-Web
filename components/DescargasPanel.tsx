"use client";

import Icono from "./Icono";
import RequiereSesion from "./RequiereSesion";
import { clasesBoton } from "./Boton";
import { descargas } from "@/lib/datos";
import { useIdioma } from "@/lib/i18n/cliente";
import { usePlan, type Sesion } from "@/lib/auth";

function Descarga({ icono, d }: { icono: "pc" | "celular"; d: { nombre: string; detalle: string; url: string | null } }) {
  const { t } = useIdioma();
  return (
    <div className="flex flex-col panel p-8">
      <Icono nombre={icono} tamaño={24} className="text-acento-fuerte" />
      <h3 className="t-tarjeta mt-4">{d.nombre}</h3>
      <p className="mt-1 text-suave">{d.detalle}</p>
      <div className="mt-8 flex-1" />
      {d.url ? (
        <a href={d.url} className={clasesBoton("primario")} download>
          <Icono nombre="descarga" />
          {t.comun.descargar}
        </a>
      ) : (
        <>
          <button type="button" aria-disabled="true" className={clasesBoton("primario")}>
            <Icono nombre="descarga" />
            {t.comun.descargar}
          </button>
          <p className="mt-3 text-sm text-suave">{t.descargas.noPublicado}</p>
        </>
      )}
    </div>
  );
}

function Contenido({ sesion }: { sesion: Sesion }) {
  const { t } = useIdioma();
  const { plan: id } = usePlan(sesion.id);
  const plan = t.planes.lista.find((p) => p.id === id)!;
  return (
    <div className="space-y-6">
      <div className="panel p-8">
        <h2 className="t-tarjeta">{t.descargas.licencia}</h2>
        <p className="mt-3 text-suave">
          {t.descargas.sesionComo} <strong className="font-medium text-tinta">{sesion.correo}</strong>.
        </p>
        <p className="mt-4 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-hundido px-3 py-1 text-sm font-medium">{t.planes.etiqueta.replace("{n}", plan.nombre)}</span>
          {id === "gratis" && (
            <a href="/precios" className="enlace">
              {t.descargas.pasarPremium}
            </a>
          )}
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Descarga icono="pc" d={{ ...t.descargas.windows, ...descargas.windows }} />
        <Descarga icono="celular" d={{ ...t.descargas.android, ...descargas.android }} />
      </div>
    </div>
  );
}

export default function DescargasPanel() {
  const { t } = useIdioma();
  return (
    <RequiereSesion motivo={t.descargas.motivo}>
      {(sesion) => <Contenido sesion={sesion} />}
    </RequiereSesion>
  );
}
