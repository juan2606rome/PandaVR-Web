import Link from "next/link";
import Logo from "./Logo";
import { obtenerIdioma } from "@/lib/i18n";

export default async function Footer() {
  const { t } = await obtenerIdioma();
  const columnas = [
    {
      titulo: t.footer.producto,
      enlaces: [
        { href: "/#como-funciona", texto: t.nav.comoFunciona },
        { href: "/precios", texto: t.nav.precios },
        { href: "/descargar", texto: t.comun.descargar },
        { href: "/blog", texto: t.nav.blog },
      ],
    },
    {
      titulo: t.footer.cuenta,
      enlaces: [
        { href: "/iniciar-sesion", texto: t.comun.iniciarSesion },
        { href: "/registro", texto: t.comun.crearCuenta },
        { href: "/cuenta", texto: t.comun.miCuenta },
      ],
    },
    {
      titulo: t.footer.legal,
      enlaces: [
        { href: "/terminos", texto: t.footer.terminos },
        { href: "/privacidad", texto: t.footer.privacidad },
        { href: "/reembolsos", texto: t.footer.reembolsos },
        { href: "/soporte", texto: t.nav.soporte },
      ],
    },
  ];
  return (
    <footer className="px-3 pb-3 md:px-6 md:pb-6">
      <div className="panel mx-auto max-w-[1200px]">
      <div className="grid gap-12 px-6 py-12 md:grid-cols-[1.4fr_repeat(3,1fr)] md:px-10 md:py-14">
        <div>
          <Logo etiqueta={t.comun.inicio} />
          <p className="mt-4 max-w-xs text-sm text-suave">{t.comun.lema}</p>
        </div>
        {columnas.map((c) => (
          <nav key={c.titulo} aria-label={c.titulo}>
            <h2 className="text-sm font-medium text-tenue">{c.titulo}</h2>
            <ul className="mt-4 space-y-2">
              {c.enlaces.map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className="inline-flex min-h-6 items-center text-sm text-suave transition-colors duration-200 hover:text-tinta">
                    {e.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-linea">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-5 text-sm text-tenue md:px-10">
          <p>© 2026 PandaVR</p>
          <p className="flex gap-6">
            <Link href="/terminos" className="transition-colors duration-200 hover:text-tinta">{t.footer.terminosCorto}</Link>
            <Link href="/privacidad" className="transition-colors duration-200 hover:text-tinta">{t.footer.privacidadCorto}</Link>
            <Link href="/reembolsos" className="transition-colors duration-200 hover:text-tinta">{t.footer.reembolsosCorto}</Link>
          </p>
        </div>
      </div>
      </div>
    </footer>
  );
}
