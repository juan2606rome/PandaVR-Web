"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { useSesion } from "@/lib/auth";

const enlaces = [
  { href: "/#como-funciona", texto: "Cómo funciona" },
  { href: "/#funciones", texto: "Funciones" },
  { href: "/precios", texto: "Precios" },
  { href: "/blog", texto: "Blog" },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const [desplazado, setDesplazado] = useState(false);
  const ruta = usePathname();
  const { sesion } = useSesion();

  useEffect(() => {
    const alDesplazar = () => setDesplazado(window.scrollY > 8);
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

  // Todos los enlaces comparten alto (40) y padding; el activo lleva fondo y subrayado cian.
  const claseEnlace = (href: string, alto = "h-10") =>
    `inline-flex ${alto} items-center rounded-full px-4 text-[0.9375rem] transition-colors duration-150 ${
      ruta === href ? "bg-white/10 text-tinta" : "text-[#b7c3d4] hover:bg-white/[0.06] hover:text-tinta"
    }`;

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        aria-label="Principal"
        className={`mx-auto max-w-5xl rounded-[28px] border backdrop-blur-sm transition-colors duration-200 ${
          abierto || desplazado
            ? `border-white/[0.14] ${abierto ? "bg-noche-800" : "bg-noche-800/95"} shadow-[0_8px_24px_-12px_rgba(0,0,0,0.7)]`
            : "border-white/10 bg-noche-800/85"
        }`}
      >
        <div className="flex h-14 items-center gap-2 px-2">
          <Logo className="pl-2" />
          <ul className="hidden flex-1 items-center justify-center gap-1 lg:flex">
            {enlaces.map((e) => (
              <li key={e.href}>
                <Link href={e.href} className={claseEnlace(e.href)} aria-current={ruta === e.href ? "page" : undefined}>
                  {e.texto}
                </Link>
              </li>
            ))}
          </ul>
          <div className="ml-auto hidden items-center gap-1 lg:flex">
            <Link href={cuenta.href} className={claseEnlace(cuenta.href)} aria-current={ruta === cuenta.href ? "page" : undefined}>
              {cuenta.texto}
            </Link>
            <Link
              href="/descargar"
              className="inline-flex h-10 items-center rounded-full bg-tinta px-5 text-[0.9375rem] font-medium text-noche-950 transition-colors duration-150 hover:bg-white active:bg-[#cfd9e6]"
            >
              Descargar
            </Link>
          </div>
          <button
            type="button"
            className="ml-auto inline-flex size-10 items-center justify-center rounded-full text-tinta transition-colors duration-150 hover:bg-white/10 lg:hidden"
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
          <div id="menu-movil" className="max-h-[calc(100dvh-6.5rem)] overflow-y-auto border-t border-white/10 p-2 lg:hidden">
            <ul className="flex flex-col gap-1">
              {[...enlaces, cuenta].map((e) => (
                <li key={e.href}>
                  <Link
                    href={e.href}
                    onClick={() => setAbierto(false)}
                    aria-current={ruta === e.href ? "page" : undefined}
                    className={`${claseEnlace(e.href, "h-12")} w-full`}
                  >
                    {e.texto}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/descargar"
              onClick={() => setAbierto(false)}
              className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-full bg-tinta font-medium text-noche-950 transition-colors duration-150 hover:bg-white active:bg-[#cfd9e6]"
            >
              Descargar
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
