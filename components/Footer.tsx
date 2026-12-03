import Link from "next/link";
import Logo from "./Logo";
import { sitio } from "@/lib/datos";

const columnas = [
  {
    titulo: "Producto",
    enlaces: [
      { href: "/#como-funciona", texto: "Cómo funciona" },
      { href: "/precios", texto: "Precios" },
      { href: "/descargar", texto: "Descargar" },
      { href: "/blog", texto: "Blog" },
    ],
  },
  {
    titulo: "Cuenta",
    enlaces: [
      { href: "/iniciar-sesion", texto: "Iniciar sesión" },
      { href: "/registro", texto: "Crear cuenta" },
      { href: "/cuenta", texto: "Mi cuenta" },
    ],
  },
  {
    titulo: "Legal",
    enlaces: [
      { href: "/terminos", texto: "Términos de uso" },
      { href: "/privacidad", texto: "Privacidad y telemetría" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-linea bg-noche-950">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-tenue">{sitio.lema}.</p>
        </div>
        {columnas.map((c) => (
          <nav key={c.titulo} aria-label={c.titulo}>
            <h2 className="font-sans text-base font-semibold tracking-normal">{c.titulo}</h2>
            <ul className="mt-4 space-y-2">
              {c.enlaces.map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className="text-tenue transition-colors duration-150 hover:text-tinta">
                    {e.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-linea">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-6 text-sm text-tenue">
          <p>© 2026 PandaVR</p>
          <p className="flex gap-6">
            <Link href="/terminos" className="transition-colors duration-150 hover:text-tinta">Términos</Link>
            <Link href="/privacidad" className="transition-colors duration-150 hover:text-tinta">Privacidad</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
