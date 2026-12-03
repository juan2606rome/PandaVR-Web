"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import RequiereSesion from "./RequiereSesion";
import Boton from "./Boton";
import { listarDispositivos, useSesion } from "@/lib/auth";
import { useTelemetria } from "@/lib/telemetria";
import { planes } from "@/lib/datos";
import { obtenerLicencia } from "@/lib/pagos";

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

export default function CuentaPanel() {
  const router = useRouter();
  const { salir } = useSesion();
  const dispositivos = listarDispositivos();
  const licencia = obtenerLicencia();
  const plan = planes.find((p) => p.id === licencia.plan)!;

  return (
    <RequiereSesion motivo="Entra para ver tu plan, tus dispositivos y tus ajustes de privacidad.">
      {(sesion) => (
        <div className="space-y-6">
          <div className={`${tarjeta} flex flex-wrap items-center justify-between gap-4`}>
            <div>
              <p className="text-tenue-crema">Cuenta</p>
              <p className="text-xl font-medium">{sesion.correo}</p>
            </div>
            <Boton
              variante="contorno"
              onClick={async () => {
                await salir();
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
            {licencia.plan === "gratis" && (
              <p className="mt-4 text-tenue-crema">
                Premium quita la marca y el límite de sesión con un pago único.{" "}
                <Link href="/precios" className="text-cian-profundo underline underline-offset-2">
                  Ver precios
                </Link>
              </p>
            )}
          </div>

          <div className={tarjeta}>
            <h2 className="text-2xl font-semibold">Dispositivos</h2>
            {dispositivos.length === 0 ? (
              <p className="mt-3 text-tenue-crema">
                Aún no hay dispositivos vinculados. Al iniciar sesión desde la app de escritorio o del celular aparecerán aquí.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-borde-crema">
                {dispositivos.map((d) => (
                  <li key={d.id} className="flex h-14 items-center justify-between">
                    <span>{d.nombre}</span>
                    <span className="text-sm text-tenue-crema">{new Date(d.ultimaConexion).toLocaleDateString("es")}</span>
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
      )}
    </RequiereSesion>
  );
}
