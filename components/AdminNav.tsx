import Link from "next/link";
import { obtenerIdioma } from "@/lib/i18n";
import { clasesBoton } from "./Boton";

/** Navegación del panel de administración (no aparece en la barra principal). */
export default async function AdminNav({ actual }: { actual: "usuarios" | "telemetria" | "pagos" }) {
  const { t } = await obtenerIdioma();
  const enlaces = [
    { id: "usuarios", href: "/admin", texto: t.admin.usuarios },
    { id: "telemetria", href: "/admin/telemetria", texto: t.admin.telemetria },
    { id: "pagos", href: "/admin/pagos", texto: t.admin.pagos },
  ] as const;
  return (
    <nav className="mb-8 flex flex-wrap gap-2" aria-label={t.admin.titulo}>
      {enlaces.map((e) => (
        <Link key={e.id} href={e.href} aria-current={e.id === actual ? "page" : undefined} className={clasesBoton(e.id === actual ? "primario" : "secundario", "", "sm")}>
          {e.texto}
        </Link>
      ))}
    </nav>
  );
}
