import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Proveedores from "@/components/Proveedores";
import BienvenidaSesion from "@/components/BienvenidaSesion";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: { default: "PandaVR: tu celular es tu visor VR", template: "%s | PandaVR" },
  description:
    "Usa tu celular como visor de realidad virtual para SteamVR en tu PC. Mandos con el celular y pelotas de ping-pong, 6DoF y baja latencia.",
  icons: { icon: "/panda.ico", apple: "/panda.png" },
};

export const viewport: Viewport = { themeColor: "#0d131b" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${bricolage.variable} ${figtree.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#contenido"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-lg bg-tinta px-4 py-2 font-medium text-noche-950 focus:translate-y-0"
        >
          Saltar al contenido
        </a>
        <Proveedores>
          <Navbar />
          <main id="contenido" className="flex-1">
            {children}
          </main>
          <Footer />
          <BienvenidaSesion />
        </Proveedores>
      </body>
    </html>
  );
}
