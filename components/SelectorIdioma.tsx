"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Icono from "./Icono";
import { useSesion } from "@/lib/auth";
import { clienteNavegador } from "@/lib/supabase";
import { useIdioma } from "@/lib/i18n/cliente";
import type { Idioma } from "@/lib/i18n";

const opciones: { id: Idioma; nombre: string }[] = [
  { id: "es", nombre: "Español" },
  { id: "en", nombre: "English" },
];

const guardarCookie = (v: Idioma) => {
  document.cookie = `idioma=${v}; path=/; max-age=31536000; samesite=lax`;
};

/** Botón con globo que abre un menú para elegir el idioma (cookie `idioma` + cuenta si hay sesión). */
export default function SelectorIdioma() {
  const { idioma, t } = useIdioma();
  const { sesion } = useSesion();
  const router = useRouter();
  const [abierto, setAbierto] = useState(false);
  const [pendiente, empezar] = useTransition();
  const [cargando, setCargando] = useState(false);
  const activo = useRef(false);
  const fin = useRef<ReturnType<typeof setTimeout>>(undefined);
  const caja = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: PointerEvent) => !caja.current?.contains(e.target as Node) && setAbierto(false);
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAbierto(false);
      boton.current?.focus();
    };
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("pointerdown", fuera);
      document.removeEventListener("keydown", tecla);
    };
  }, [abierto]);

  // Al terminar el refresco el contenido nuevo entra desde la derecha; luego se oculta el spinner.
  useEffect(() => {
    if (pendiente || !activo.current) return;
    activo.current = false;
    const html = document.documentElement.classList;
    html.replace("idioma-sale", "idioma-entra");
    fin.current = setTimeout(() => {
      html.remove("idioma-entra");
      setCargando(false);
    }, 300);
  }, [pendiente]);
  useEffect(
    () => () => {
      clearTimeout(fin.current);
      document.documentElement.classList.remove("idioma-sale", "idioma-entra");
    },
    [],
  );

  function elegir(nuevo: Idioma) {
    setAbierto(false);
    if (nuevo === idioma) return;
    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCargando(true);
    document.documentElement.classList.add("idioma-sale");
    // Espera a que el contenido viejo salga para que no se vea cambiar de idioma.
    setTimeout(
      () => {
        empezar(() => {
          guardarCookie(nuevo);
          if (sesion) clienteNavegador()?.auth.updateUser({ data: { idioma: nuevo } }).catch(() => {});
          router.refresh();
        });
        activo.current = true;
      },
      reducido ? 0 : 150,
    );
  }

  return (
    <div ref={caja} className="relative">
      <button
        ref={boton}
        type="button"
        aria-label={t.nav.idioma}
        aria-haspopup="true"
        aria-expanded={abierto}
        onClick={() => setAbierto((v) => !v)}
        className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-tinta transition-colors duration-200 hover:bg-hundido"
      >
        <Icono nombre="idioma" tamaño={20} />
      </button>
      {cargando && (
        <>
          <span
            aria-hidden="true"
            className="absolute right-full top-1/2 size-3.5 -translate-y-1/2 animate-spin rounded-full border-[1.5px] border-acento-fuerte/25 border-t-acento-fuerte motion-reduce:animate-none"
          />
          <span role="status" className="sr-only">
            {t.comun.cargando}
          </span>
        </>
      )}
      {abierto && (
        <ul className="panel panel-fuerte absolute right-0 top-12 z-10 w-36 p-1.5">
          {opciones.map((o) => (
            <li key={o.id}>
              <button
                type="button"
                lang={o.id}
                aria-current={o.id === idioma ? "true" : undefined}
                onClick={() => elegir(o.id)}
                className={`flex h-10 w-full cursor-pointer items-center rounded-xl px-3 text-sm transition-colors duration-200 hover:bg-hundido ${o.id === idioma ? "font-medium text-tinta" : "text-suave"}`}
              >
                {o.nombre}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
