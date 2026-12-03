"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import RequiereSesion from "./RequiereSesion";
import Boton from "./Boton";
import BotonComprar from "./BotonComprar";
import { cerrarSesion, usePlan, type Sesion } from "@/lib/auth";
import { clienteNavegador } from "@/lib/supabase";
import { useTelemetria } from "@/lib/telemetria";
import { useIdioma } from "@/lib/i18n/cliente";

const tarjeta = "panel p-8";

function Telemetria() {
  const { t } = useIdioma();
  const c = t.cuenta;
  const { cargando, activa, cambiar } = useTelemetria();
  return (
    <div className={tarjeta}>
      <div className="flex items-start justify-between gap-6">
        <div>
          <h2 id="tit-telemetria" className="t-tarjeta">
            {c.telemetria}
          </h2>
          <p id="desc-telemetria" className="mt-3 max-w-xl text-suave">
            {c.telemetriaTexto}{" "}
            <Link href="/privacidad#telemetria" className="enlace">
              {c.queSeRecoge}
            </Link>
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={activa}
          aria-labelledby="tit-telemetria"
          aria-describedby="desc-telemetria"
          disabled={cargando}
          onClick={() => cambiar(!activa)}
          className={`relative h-8 w-14 shrink-0 cursor-pointer rounded-full transition-colors duration-200 disabled:cursor-not-allowed ${activa ? "bg-acento-fuerte" : "bg-[#8a93a6]"}`}
        >
          <span
            className={`absolute left-1 top-1 size-6 rounded-full bg-white shadow-ventana transition-transform duration-200 ${activa ? "translate-x-6" : ""}`}
          />
          <span className="sr-only">{activa ? c.activada : c.desactivada}</span>
        </button>
      </div>
      <p role="status" className="mt-4 text-sm text-suave">
        {cargando ? "" : activa ? c.telemetriaOn : c.telemetriaOff}
      </p>
    </div>
  );
}

type Disp = { id: string; nombre: string | null; plataforma: string | null; ultimo_uso: string };

function Contenido({ sesion }: { sesion: Sesion }) {
  const router = useRouter();
  const { idioma, t } = useIdioma();
  const c = t.cuenta;
  const params = useSearchParams();
  const pago = params.get("pago");
  const orden = params.get("token");
  const { plan: id, recargar } = usePlan(sesion.id);
  const plan = t.planes.lista.find((p) => p.id === id)!;
  const [dispositivos, setDispositivos] = useState<Disp[]>([]);
  const [aviso, setAviso] = useState("");

  const [version, setVersion] = useState(0);

  useEffect(() => {
    let vigente = true;
    clienteNavegador()
      ?.from("dispositivos")
      .select("id,nombre,plataforma,ultimo_uso")
      .eq("revocado", false)
      .order("ultimo_uso", { ascending: false })
      .then(({ data }) => vigente && setDispositivos(data ?? []));
    return () => {
      vigente = false;
    };
  }, [version]);

  // Al volver del pago: PayPal se captura aquí; Wompi confirma por webhook, así que se refresca el plan.
  useEffect(() => {
    if (pago === "paypal" && orden) {
      fetch("/api/pagos/paypal/capturar", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${sesion.token}` },
        body: JSON.stringify({ orderId: orden }),
      })
        .then((r) => {
          setAviso(r.ok ? c.pagoOk : c.pagoError);
          recargar();
        })
        .finally(() => router.replace("/cuenta"));
    } else if (pago === "wompi") {
      let n = 0;
      const t = setInterval(() => {
        recargar();
        if (++n >= 12) clearInterval(t);
      }, 5000);
      return () => clearInterval(t);
    }
  }, [pago, orden, sesion.token, recargar, router, c.pagoOk, c.pagoError]);

  async function revocar(d: Disp) {
    await clienteNavegador()?.from("dispositivos").update({ revocado: true }).eq("id", d.id);
    setVersion((v) => v + 1);
  }

  return (
    <div className="space-y-6">
      <div className={`${tarjeta} flex flex-wrap items-center justify-between gap-4`}>
        <div>
          <p className="text-suave">{c.cuenta}</p>
          <p className="text-xl font-medium">{sesion.correo}</p>
        </div>
        <Boton
          variante="secundario"
          onClick={async () => {
            await cerrarSesion();
            router.push("/");
          }}
        >
          {c.cerrarSesion}
        </Boton>
      </div>

      <div className={tarjeta}>
        <h2 className="t-tarjeta">{c.plan}</h2>
        <p className="mt-3">
          <span className="rounded-full bg-hundido px-3 py-1 text-sm font-medium">{t.planes.etiqueta.replace("{n}", plan.nombre)}</span>
        </p>
        {(pago === "wompi" || aviso) && (
          <p role="status" className="mt-4">
            {pago === "wompi" ? c.procesando : aviso}
          </p>
        )}
        {id === "gratis" && (
          <>
            <p className="mt-4 text-suave">
              {c.premiumActiva}{" "}
              <Link href="/precios" className="enlace">
                {c.verPrecios}
              </Link>
            </p>
            <div className="mt-6 max-w-sm">
              <BotonComprar />
            </div>
          </>
        )}
      </div>

      <div className={tarjeta}>
        <h2 className="t-tarjeta">{c.dispositivos}</h2>
        {dispositivos.length === 0 ? (
          <p className="mt-3 text-suave">
            {c.sinDispositivos}
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-linea">
            {dispositivos.map((d) => (
              <li key={d.id} className="flex h-14 items-center justify-between gap-4">
                <span>{d.nombre || c.sinNombre}</span>
                <span className="flex items-center gap-4">
                  <span className="text-sm text-suave">{new Date(d.ultimo_uso).toLocaleDateString(idioma)}</span>
                  <button type="button" onClick={() => revocar(d)} className="enlace">
                    {c.revocar}
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Telemetria />

      <p className="text-sm text-suave">
        {c.borrar}{" "}
        <Link href="/privacidad#borrado" className="enlace">
          {c.politica}
        </Link>
        .
      </p>
    </div>
  );
}

/** Debe renderizarse dentro de <Suspense> (usa useSearchParams). */
export default function CuentaPanel() {
  const { t } = useIdioma();
  return (
    <RequiereSesion motivo={t.cuenta.motivo}>
      {(sesion) => <Contenido sesion={sesion} />}
    </RequiereSesion>
  );
}
