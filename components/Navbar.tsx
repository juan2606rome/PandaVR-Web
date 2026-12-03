"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Icono from "./Icono";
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
  const [bajado, setBajado] = useState(false);
  const ruta = usePathname();
  const { sesion } = useSesion();

  useEffect(() => {
    const alDesplazar = () => setBajado(window.scrollY > 24);
    alDesplazar();
    window.addEventListener("scroll", alDesplazar, { passive: true });
    return () => window.removeEventListener("scroll", alDesplazar);
  }, []);

  useEffect(() => {
    if (!abierto) return;
    const alTeclear = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", alTeclear);
    return () => window.removeEventListener("keydown", alTeclear);
  }, [abierto]);

  const cuenta = { href: sesion ? "/cuenta" : "/iniciar-sesion", texto: sesion ? "Mi cuenta" : "Iniciar sesión" };

  const claseEnlace = (href: string) =>
    `inline-flex h-10 items-center rounded-full px-4 text-sm transition-colors duration-200 ${
      ruta === href ? "bg-hundido font-medium text-tinta" : "text-suave hover:bg-hundido hover:text-tinta"
    }`;

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3">
      <nav
        aria-label="Principal"
        className={`panel mx-auto px-3 transition-[background-color] duration-300 lg:px-4 ${
          abierto ? "w-full max-w-sm lg:w-fit lg:max-w-[860px]" : "w-fit max-w-[860px]"
        } ${bajado || abierto ? "bg-white/70" : "bg-white/45"}`}
        style={{ borderRadius: abierto ? "1.75rem" : "2rem" }}
      >
        <div className="flex h-14 items-center gap-4 pl-1 lg:gap-5">
          <Logo />
          <ul className="hidden items-center gap-1 lg:flex">
            {enlaces.map((e) => (
              <li key={e.href}>
                <Link href={e.href} className={claseEnlace(e.href)} aria-current={ruta === e.href ? "page" : undefined}>
                  {e.texto}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden items-center gap-1 lg:flex">
            <Link href={cuenta.href} className={claseEnlace(cuenta.href)} aria-current={ruta === cuenta.href ? "page" : undefined}>
              {cuenta.texto}
            </Link>
            <Link href="/descargar" className={clasesBoton("primario", "", "sm")}>
              Descargar
            </Link>
          </div>
          <button
            type="button"
            className="ml-auto inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-tinta transition-colors duration-200 hover:bg-hundido lg:hidden"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setAbierto((v) => !v)}
          >
            <Icono nombre={abierto ? "cerrar" : "menu"} tamaño={20} />
          </button>
        </div>
        {abierto && (
          <div id="menu-movil" className="max-h-[calc(100dvh-6rem)] overflow-y-auto px-2 pb-4 lg:hidden">
            <ul className="flex flex-col">
              {[...enlaces, cuenta].map((e) => (
                <li key={e.href} className="border-t border-linea first:border-t-0">
                  <Link
                    href={e.href}
                    onClick={() => setAbierto(false)}
                    aria-current={ruta === e.href ? "page" : undefined}
                    className={`flex h-12 items-center text-base ${ruta === e.href ? "font-medium text-tinta" : "text-suave"}`}
                  >
                    {e.texto}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/descargar" onClick={() => setAbierto(false)} className={clasesBoton("primario", "mt-3 w-full")}>
              Descargar
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
