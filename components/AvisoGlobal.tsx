"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Icono from "./Icono";
import { CLAVE_AVISO, EVENTO_AVISO, mostrarAviso, type Aviso } from "@/lib/aviso";
import { useIdioma } from "@/lib/i18n/cliente";

/** Aviso breve centrado arriba. Lee los avisos de `mostrarAviso` y `?aviso=confirmada`. */
export default function AvisoGlobal() {
  const { t } = useIdioma();
  const router = useRouter();
  const ruta = usePathname();
  const [aviso, setAviso] = useState<Aviso | null>(null);

  useEffect(() => {
    const leer = () => {
      try {
        const v = sessionStorage.getItem(CLAVE_AVISO);
        if (!v) return;
        sessionStorage.removeItem(CLAVE_AVISO);
        setAviso(JSON.parse(v));
      } catch {}
    };
    leer();
    window.addEventListener(EVENTO_AVISO, leer);
    return () => window.removeEventListener(EVENTO_AVISO, leer);
  }, []);

  // Llegada desde el enlace de confirmación del correo.
  const confirmada = t.aviso.confirmada;
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    if (p.get("aviso") !== "confirmada") return;
    mostrarAviso(confirmada);
    p.delete("aviso");
    const resto = p.toString();
    router.replace(ruta + (resto ? `?${resto}` : ""));
  }, [ruta, router, confirmada]);

  useEffect(() => {
    if (!aviso) return;
    const cerrar = () => setAviso(null);
    const id = setTimeout(cerrar, 2500);
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && cerrar();
    window.addEventListener("keydown", tecla);
    return () => {
      clearTimeout(id);
      window.removeEventListener("keydown", tecla);
    };
  }, [aviso]);

  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 top-20 z-[70] flex justify-center px-4">
      {aviso && (
        <button
          type="button"
          onClick={() => setAviso(null)}
          className="aviso-entra panel panel-fuerte pointer-events-auto inline-flex cursor-pointer items-center gap-3 px-5 py-3 text-tinta"
        >
          <Icono nombre={aviso.tipo === "ok" ? "check" : "alerta"} tamaño={20} className={aviso.tipo === "ok" ? "text-acento-fuerte" : "text-error"} />
          <span className="font-medium">{aviso.texto}</span>
        </button>
      )}
    </div>
  );
}
