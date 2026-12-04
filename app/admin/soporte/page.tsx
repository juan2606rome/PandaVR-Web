import { fechaHora } from "@/lib/fecha";
import type { Metadata } from "next";
import Link from "next/link";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import AdminNav from "@/components/AdminNav";
import Boton, { clasesBoton } from "@/components/Boton";
import { exigirAdmin } from "@/lib/admin";
import { obtenerIdioma } from "@/lib/i18n";
import { estadoSoporte, notaSoporte } from "../acciones";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await obtenerIdioma()).t.admin.soporte, robots: { index: false } };
}

export default async function Soporte({ searchParams }: PageProps<"/admin/soporte">) {
  const { admin } = await exigirAdmin();
  const { idioma, t } = await obtenerIdioma();
  const a = t.admin;
  const sp = await searchParams;
  const estado = sp.estado === "resuelto" ? "resuelto" : "abierto";
  const { data } = await admin
    .from("soporte")
    .select("id,creado,nombre,email,categoria,mensaje,estado,nota_admin")
    .eq("estado", estado)
    .order("creado", { ascending: false })
    .limit(100);
  const categorias = t.soporte.categorias as Record<string, string>;

  return (
    <>
      <EncabezadoPagina titulo={a.soporte} descripcion={a.descripcion} />
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <AdminNav actual="soporte" />
          <div className="mb-6 flex gap-2">
            <Link href="/admin/soporte" className={clasesBoton(estado === "abierto" ? "primario" : "secundario", "", "sm")}>{a.abiertos}</Link>
            <Link href="/admin/soporte?estado=resuelto" className={clasesBoton(estado === "resuelto" ? "primario" : "secundario", "", "sm")}>{a.resueltos}</Link>
          </div>
          {(data ?? []).length === 0 && <p className="text-suave">{a.sinTickets}</p>}
          <ul className="space-y-4">
            {data?.map((s) => (
              <li key={s.id} className="panel p-6">
                <details>
                  <summary className="cursor-pointer list-none text-sm [&::-webkit-details-marker]:hidden">
                    <span className="text-tenue">{fechaHora(s.creado, idioma)}</span> · <strong className="font-medium">{s.nombre}</strong> · {s.email} · {categorias[s.categoria] ?? s.categoria}
                  </summary>
                  <p className="mt-4 whitespace-pre-wrap break-words">{s.mensaje}</p>
                  <form action={notaSoporte.bind(null, s.id)} className="mt-4">
                    <label className="text-sm text-suave">
                      {a.nota}
                      <textarea name="nota" defaultValue={s.nota_admin ?? ""} maxLength={2000} rows={3} className="campo mt-1 h-auto py-3" />
                    </label>
                    <Boton type="submit" variante="secundario" className="mt-2">{a.guardarNota}</Boton>
                  </form>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <form action={estadoSoporte.bind(null, s.id, s.estado === "abierto" ? "resuelto" : "abierto")}>
                      <Boton type="submit">{s.estado === "abierto" ? a.marcarResuelto : a.reabrir}</Boton>
                    </form>
                    <a href={`mailto:${s.email}?subject=${encodeURIComponent(a.asunto)}`} className={clasesBoton("secundario")}>{a.responder}</a>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
