"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAlmacen } from "@/lib/almacen";
import { useSesion } from "@/lib/auth";
import { configurado } from "@/lib/supabase";
import Boton, { clasesBoton } from "./Boton";
import { useIdioma } from "@/lib/i18n/cliente";

const SIN_AVISO = ["/auth", "/iniciar-sesion", "/registro"];

/** Aviso de bienvenida que invita a iniciar sesión; se puede cerrar y no vuelve a salir. */
export default function BienvenidaSesion() {
  const ruta = usePathname();
  const { t } = useIdioma();
  const { cargando, sesion } = useSesion();
  const [visto, poner] = useAlmacen("pv_bienvenida");
  const [cerrado, setCerrado] = useState(false);

  const cerrar = () => {
    setCerrado(true);
    try {
      poner("1");
    } catch {}
  };

  const visible =
    configurado() && !cargando && !sesion && visto === null && !cerrado && !SIN_AVISO.some((r) => ruta.startsWith(r));

  useEffect(() => {
    if (!visible) return;
    const alTeclear = (e: KeyboardEvent) => e.key === "Escape" && cerrar();
    window.addEventListener("keydown", alTeclear);
    return () => window.removeEventListener("keydown", alTeclear);
  });

  if (!visible) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-tinta/35 p-6 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="tit-bienvenida"
        className="panel panel-fuerte w-full max-w-md p-8"
      >
        <h2 id="tit-bienvenida" className="t-tarjeta">
          {t.bienvenida.titulo}
        </h2>
        <p className="mt-3 text-suave">
          {t.bienvenida.texto}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/iniciar-sesion" onClick={cerrar} className={clasesBoton("primario")}>
            {t.comun.iniciarSesion}
          </Link>
          <Boton variante="secundario" onClick={cerrar}>
            {t.bienvenida.seguir}
          </Boton>
        </div>
      </div>
    </div>
  );
}
