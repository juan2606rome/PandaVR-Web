import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Proveedores from "@/components/Proveedores";
import AvisoGlobal from "@/components/AvisoGlobal";
import { obtenerIdioma } from "@/lib/i18n";
import { datosAdmin } from "@/lib/admin";

// Tipografía única: Inter (la del sistema espacial), pesos 400 / 500 / 600.
const interfaz = Inter({
  variable: "--font-interfaz",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await obtenerIdioma();
  return { title: { default: t.meta.titulo, template: "%s | PandaVR" }, description: t.meta.descripcion };
}

export const viewport: Viewport = { themeColor: "#eaf0f8" };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const valor = await obtenerIdioma();
  const esAdmin = Boolean(await datosAdmin());
  return (
    <html lang={valor.idioma} className={interfaz.variable}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#contenido"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-tinta px-4 py-2 font-medium text-white focus:translate-y-0"
        >
          {valor.t.nav.saltar}
        </a>
        <Proveedores valor={valor}>
          <Navbar admin={esAdmin} />
          <AvisoGlobal />
          <main id="contenido" className="flex-1">
            {children}
          </main>
          <Footer />
        </Proveedores>
      </body>
    </html>
  );
}
