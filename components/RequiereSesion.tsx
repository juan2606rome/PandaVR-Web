"use client";

import Link from "next/link";
import { useSesion, type Sesion } from "@/lib/auth";
import { clasesBoton } from "./Boton";

/** Muestra el contenido solo con sesión; si no, invita a entrar. */
export default function RequiereSesion({
  motivo,
  volverA,
  children,
}: {
  motivo: string;
  volverA?: string;
  children: (sesion: Sesion) => React.ReactNode;
}) {
  const { cargando, sesion } = useSesion();
  if (cargando) return <p className="py-10 text-tenue-crema" role="status">Cargando…</p>;
  if (!sesion) {
    return (
      <div className="max-w-xl rounded-3xl border border-borde-crema bg-papel p-8">
        <h2 className="text-2xl font-semibold">Necesitas iniciar sesión</h2>
        <p className="mt-3 text-tenue-crema">{motivo}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={volverA ? `/iniciar-sesion?siguiente=${encodeURIComponent(volverA)}` : "/iniciar-sesion"} className={clasesBoton("oscuro")}>
            Iniciar sesión
          </Link>
          <Link href={volverA ? `/registro?siguiente=${encodeURIComponent(volverA)}` : "/registro"} className={clasesBoton("contorno")}>
            Crear cuenta
          </Link>
        </div>
      </div>
    );
  }
  return <>{children(sesion)}</>;
}
