"use client";

import Link from "next/link";
import { useSesion, type Sesion } from "@/lib/auth";
import { configurado } from "@/lib/supabase";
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
  if (!configurado()) return <p className="py-10 text-suave" role="status">Cuentas no disponibles todavía.</p>;
  if (cargando) return <p className="py-10 text-suave" role="status">Cargando…</p>;
  if (!sesion) {
    return (
      <div className="max-w-xl panel p-8">
        <h2 className="t-tarjeta">Necesitas iniciar sesión</h2>
        <p className="mt-3 text-suave">{motivo}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={volverA ? `/iniciar-sesion?next=${encodeURIComponent(volverA)}` : "/iniciar-sesion"} className={clasesBoton("primario")}>
            Iniciar sesión
          </Link>
          <Link href={volverA ? `/registro?next=${encodeURIComponent(volverA)}` : "/registro"} className={clasesBoton("secundario")}>
            Crear cuenta
          </Link>
        </div>
      </div>
    );
  }
  return <>{children(sesion)}</>;
}
