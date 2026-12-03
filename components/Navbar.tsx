"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { clasesBoton } from "./Boton";
import { useSesion } from "@/lib/auth";

const enlaces = [
  { href: "/#como-funciona", texto: "Cómo funciona" },
  { href: "/#funciones", texto: "Funciones" },
  { href: "/precios", texto: "Precios" },
  { href: "/blog", texto: "Blog" },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const ruta = usePathname();
  const { sesion } = useSesion();

  useEffect(() => {
    if (!abierto) return;
    const alTeclear = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", alTeclear);
    return () => window.removeEventListener("keydown", alTeclear);
  }, [abierto]);

  const claseEnlace = (href: string) =>
    `rounded-full px-4 py-2 text-[0.9375rem] transition-colors duration-150 hover:bg-noche-600 hover:text-tinta ${
      ruta === href ? "bg-noche-600 text-tinta" : "text-tenue"
    }`;

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        aria-label="Principal"
        className="mx-auto max-w-4xl rounded-[28px] border border-linea bg-noche-900/75 backdrop-blur-md"
      >
        <div className="flex h-14 items-center justify-between pl-4 pr-2">
          <Logo />
          <ul className="hidden items-center gap-1 md:flex">
            {enlaces.map((e) => (
              <li key={e.href}>
                <Link href={e.href} className={claseEnlace(e.href)} aria-current={ruta === e.href ? "page" : undefined}>
                  {e.texto}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden items-center gap-1 md:flex">
            <Link href={sesion ? "/cuenta" : "/iniciar-sesion"} className={claseEnlace(sesion ? "/cuenta" : "/iniciar-sesion")}>
              {sesion ? "Mi cuenta" : "Iniciar sesión"}
            </Link>
            <Link href="/descargar" className={clasesBoton("primario", "h-10 rounded-full px-5 text-[0.9375rem]")}>
              Descargar
            </Link>
          </div>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full text-tinta transition-colors duration-150 hover:bg-noche-600 md:hidden"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setAbierto((v) => !v)}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
              {abierto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
        {abierto && (
          <ul id="menu-movil" className="flex flex-col gap-1 border-t border-linea p-3 md:hidden">
            {[...enlaces, { href: sesion ? "/cuenta" : "/iniciar-sesion", texto: sesion ? "Mi cuenta" : "Iniciar sesión" }].map((e) => (
              <li key={e.href}>
                <Link href={e.href} onClick={() => setAbierto(false)} className={`block ${claseEnlace(e.href)}`}>
                  {e.texto}
                </Link>
              </li>
            ))}
            <li className="pt-1">
              <Link href="/descargar" onClick={() => setAbierto(false)} className={clasesBoton("primario", "w-full")}>
                Descargar
              </Link>
            </li>
          </ul>
        )}
      </nav>
    </header>
  );
}
