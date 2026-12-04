"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Icono from "./Icono";
import { clasesBoton } from "./Boton";
import SelectorIdioma from "./SelectorIdioma";
import { useSesion } from "@/lib/auth";
import { useIdioma } from "@/lib/i18n/cliente";

export default function Navbar({ admin: adminServidor = false }: { admin?: boolean }) {
  const [abierto, setAbierto] = useState(false);
  const [bajado, setBajado] = useState(false);
  const ruta = usePathname();
  const { cargando, sesion } = useSesion();
  // El servidor decide quién es admin; al cerrar sesión se oculta al instante sin esperar a recargar.
  const admin = adminServidor && (cargando || !!sesion);
  const { t } = useIdioma();
  const enlaces = [
    { href: "/#como-funciona", texto: t.nav.comoFunciona },
    { href: "/#funciones", texto: t.nav.funciones },
    { href: "/precios", texto: t.nav.precios },
    { href: "/blog", texto: t.nav.blog },
  ];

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

  const cuenta = { href: sesion ? "/cuenta" : "/iniciar-sesion", texto: sesion ? t.comun.miCuenta : t.comun.iniciarSesion };

  const enlaceAdmin = admin ? [{ href: "/admin", texto: t.nav.admin }] : [];

  const claseEnlace = (href: string) =>
    `inline-flex h-10 items-center whitespace-nowrap rounded-full px-4 text-sm transition-colors duration-200 ${
      ruta === href ? "bg-hundido font-medium text-tinta" : "text-suave hover:bg-hundido hover:text-tinta"
    }`;

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3">
      <nav
        aria-label={t.nav.principal}
        className={`panel mx-auto px-3 transition-[background-color] duration-300 lg:px-4 ${
          abierto ? "w-full max-w-sm lg:w-fit lg:max-w-[960px]" : "w-fit max-w-[960px]"
        } ${bajado || abierto ? "bg-white/70" : "bg-white/45"}`}
        style={{ borderRadius: abierto ? "1.75rem" : "2rem" }}
      >
        <div className="flex h-14 items-center gap-4 pl-1 lg:gap-5">
          <Logo etiqueta={t.comun.inicio} />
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
            <SelectorIdioma />
            {admin && (
              <Link
                href="/admin"
                aria-label={t.nav.adminPanel}
                title={t.nav.adminPanel}
                aria-current={ruta === "/admin" ? "page" : undefined}
                className={`inline-flex size-10 items-center justify-center rounded-full text-tinta transition-colors duration-200 hover:bg-hundido ${ruta === "/admin" ? "bg-hundido" : ""}`}
              >
                <Icono nombre="escudo" tamaño={20} />
              </Link>
            )}
            <Link href={cuenta.href} className={claseEnlace(cuenta.href)} aria-current={ruta === cuenta.href ? "page" : undefined}>
              {cuenta.texto}
            </Link>
            <Link href="/descargar" className={clasesBoton("primario", "", "sm")}>
              {t.comun.descargar}
            </Link>
          </div>
          <div className="ml-auto flex items-center gap-1 lg:hidden">
            <SelectorIdioma />
          <button
            type="button"
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-tinta transition-colors duration-200 hover:bg-hundido"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? t.nav.cerrar : t.nav.abrir}
            onClick={() => setAbierto((v) => !v)}
          >
            <Icono nombre={abierto ? "cerrar" : "menu"} tamaño={20} />
          </button>
          </div>
        </div>
        {abierto && (
          <div id="menu-movil" className="max-h-[calc(100dvh-6rem)] overflow-y-auto px-2 pb-4 lg:hidden">
            <ul className="flex flex-col">
              {[...enlaces, { href: "/soporte", texto: t.nav.soporte }, ...enlaceAdmin, cuenta].map((e) => (
                <li key={e.href} className="border-t border-linea first:border-t-0">
                  <Link
                    href={e.href}
                    onClick={() => setAbierto(false)}
                    aria-current={ruta === e.href ? "page" : undefined}
                    className={`flex h-12 items-center whitespace-nowrap text-base ${ruta === e.href ? "font-medium text-tinta" : "text-suave"}`}
                  >
                    {e.texto}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/descargar" onClick={() => setAbierto(false)} className={clasesBoton("primario", "mt-3 w-full")}>
              {t.comun.descargar}
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
