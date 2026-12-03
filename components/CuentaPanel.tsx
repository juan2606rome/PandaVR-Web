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
import { planes } from "@/lib/datos";

const tarjeta = "rounded-3xl border border-borde-crema bg-papel p-8";

function Telemetria() {
  const { cargando, activa, cambiar } = useTelemetria();
  return (
    <div className={tarjeta}>
      <div className="flex items-start justify-between gap-6">
        <div>
          <h2 id="tit-telemetria" className="text-2xl font-semibold">
            Telemetría
          </h2>
          <p id="desc-telemetria" className="mt-3 max-w-xl text-tenue-crema">
            Enviar datos técnicos anónimos de uso (versión, tipo de dispositivo, errores) para mejorar PandaVR. Nunca incluye tu video ni tu cámara.{" "}
            <Link href="/privacidad#telemetria" className="text-cian-profundo underline underline-offset-2">
              Qué se recoge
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
          className={`relative h-8 w-14 shrink-0 rounded-full transition-colors duration-200 ${activa ? "bg-cian-profundo" : "bg-[#6f7c8f]"}`}
        >
          <span
            className={`absolute left-1 top-1 size-6 rounded-full bg-white transition-transform duration-200 ${activa ? "translate-x-6" : ""}`}
          />
          <span className="sr-only">{activa ? "Activada" : "Desactivada"}</span>
        </button>
      </div>
      <p role="status" className="mt-4 text-sm text-tenue-crema">
        {cargando ? "" : activa ? "La telemetría está activada." : "La telemetría está desactivada."}
      </p>
    </div>
  );
}

type Disp = { id: string; nombre: string | null; plataforma: string | null; ultimo_uso: string };

function Contenido({ sesion }: { sesion: Sesion }) {
  const router = useRouter();
  const params = useSearchParams();
  const pago = params.get("pago");
  const orden = params.get("token");
  const { plan: id, recargar } = usePlan(sesion.id);
  const plan = planes.find((p) => p.id === id)!;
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
          setAviso(r.ok ? "Pago recibido. Ya tienes Premium." : "No pudimos confirmar el pago de PayPal. Si te cobraron, escríbenos.");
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
  }, [pago, orden, sesion.token, recargar, router]);

  async function revocar(d: Disp) {
    await clienteNavegador()?.from("dispositivos").update({ revocado: true }).eq("id", d.id);
    setVersion((v) => v + 1);
  }

  return (
    <div className="space-y-6">
      <div className={`${tarjeta} flex flex-wrap items-center justify-between gap-4`}>
        <div>
          <p className="text-tenue-crema">Cuenta</p>
          <p className="text-xl font-medium">{sesion.correo}</p>
        </div>
        <Boton
          variante="contorno"
          onClick={async () => {
            await cerrarSesion();
            router.push("/");
          }}
        >
          Cerrar sesión
        </Boton>
      </div>

      <div className={tarjeta}>
        <h2 className="text-2xl font-semibold">Plan</h2>
        <p className="mt-3">
          <span className="rounded-full bg-crema-2 px-4 py-1 font-medium">Plan {plan.nombre}</span>
        </p>
        {(pago === "wompi" || aviso) && (
          <p role="status" className="mt-4">
            {pago === "wompi" ? "Procesando el pago, se actualizará en unos segundos." : aviso}
          </p>
        )}
        {id === "gratis" && (
          <>
            <p className="mt-4 text-tenue-crema">
              Premium activa 2 mandos, seguimiento de posición, Guardián, pantallas y simulación con un pago único.{" "}
              <Link href="/precios" className="text-cian-profundo underline underline-offset-2">
                Ver precios
              </Link>
            </p>
            <div className="mt-6 max-w-sm">
              <BotonComprar />
            </div>
          </>
        )}
      </div>

      <div className={tarjeta}>
        <h2 className="text-2xl font-semibold">Dispositivos</h2>
        {dispositivos.length === 0 ? (
          <p className="mt-3 text-tenue-crema">
            Aún no hay dispositivos vinculados. Al iniciar sesión desde la app de escritorio aparecerán aquí.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-borde-crema">
            {dispositivos.map((d) => (
              <li key={d.id} className="flex h-14 items-center justify-between gap-4">
                <span>{d.nombre || "Dispositivo sin nombre"}</span>
                <span className="flex items-center gap-4">
                  <span className="text-sm text-tenue-crema">{new Date(d.ultimo_uso).toLocaleDateString("es")}</span>
                  <button type="button" onClick={() => revocar(d)} className="text-cian-profundo underline underline-offset-2">
                    Revocar
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Telemetria />

      <p className="text-sm text-tenue-crema">
        ¿Quieres borrar tu cuenta y tus datos? Mira cómo en la{" "}
        <Link href="/privacidad#borrado" className="text-cian-profundo underline underline-offset-2">
          política de privacidad
        </Link>
        .
      </p>
    </div>
  );
}

/** Debe renderizarse dentro de <Suspense> (usa useSearchParams). */
export default function CuentaPanel() {
  return (
    <RequiereSesion motivo="Entra para ver tu plan, tus dispositivos y tus ajustes de privacidad.">
      {(sesion) => <Contenido sesion={sesion} />}
    </RequiereSesion>
  );
}
