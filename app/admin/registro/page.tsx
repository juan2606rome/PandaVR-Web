import { fechaHora } from "@/lib/fecha";
import type { Metadata } from "next";
import Link from "next/link";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import AdminNav from "@/components/AdminNav";
import Boton, { clasesBoton } from "@/components/Boton";
import { exigirAdmin } from "@/lib/admin";
import { obtenerIdioma } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await obtenerIdioma()).t.admin.registro, robots: { index: false } };
}

const TIPOS = [
  "cuenta_creada",
  "cuenta_eliminada",
  "premium_comprado",
  "premium_admin_dado",
  "premium_admin_quitado",
  "premium_admin_restaurado",
  "dispositivo_vinculado",
  "dispositivo_revocado",
  "usuario_eliminado_admin",
];
const POR_PAGINA = 25;

export default async function Registro({ searchParams }: PageProps<"/admin/registro">) {
  const { admin } = await exigirAdmin();
  const { idioma, t } = await obtenerIdioma();
  const a = t.admin;
  const sp = await searchParams;
  const tipo = TIPOS.find((x) => x === sp.tipo);
  // Se quitan los comodines de LIKE y las comas/paréntesis de la sintaxis del filtro.
  const q = String(sp.q ?? "").trim().replace(/[%_,()\\]/g, "").slice(0, 100);
  const pagina = Math.max(1, Math.floor(Number(sp.pagina)) || 1);

  let consulta = admin
    .from("registro")
    .select("id,creado,tipo,email,actor,detalle", { count: "exact" })
    .order("creado", { ascending: false })
    .range((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA - 1);
  if (tipo) consulta = consulta.eq("tipo", tipo);
  if (q) consulta = consulta.or(`email.ilike.%${q}%,tipo.ilike.%${q}%,actor.ilike.%${q}%`);
  const { data, count } = await consulta;
  const hayMas = (count ?? 0) > pagina * POR_PAGINA;
  const enlace = (p: number) => {
    const qs = new URLSearchParams({ ...(tipo && { tipo }), ...(q && { q }), pagina: String(p) });
    return `/admin/registro?${qs}`;
  };

  return (
    <>
      <EncabezadoPagina titulo={a.registro} descripcion={a.descripcion} />
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <AdminNav actual="registro" />
          <div className="panel p-8">
            <form className="flex flex-wrap items-end gap-3">
              <label className="text-sm text-suave">
                {a.evento}
                <select name="tipo" defaultValue={tipo ?? ""} className="campo mt-1">
                  <option value="">{a.todos}</option>
                  {TIPOS.map((x) => <option key={x} value={x}>{x}</option>)}
                </select>
              </label>
              <label className="text-sm text-suave">
                {a.buscarRegistro}
                <input name="q" defaultValue={q} placeholder={a.buscarRegistro} className="campo mt-1" />
              </label>
              <Boton type="submit">{a.filtrar}</Boton>
            </form>
            {(data ?? []).length === 0 ? (
              <p className="mt-4 text-sm text-suave">{a.sinRegistros}</p>
            ) : (
              <ul className="mt-4 divide-y divide-linea text-sm">
                {data!.map((e) => (
                  <li key={e.id}>
                    <details className="py-2">
                      <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                        <span className="text-tenue">{fechaHora(e.creado, idioma)}</span> · <strong className="font-medium">{e.tipo}</strong> · {e.email ?? "—"} · {e.actor ?? "—"}
                      </summary>
                      <pre className="mt-2 max-h-80 overflow-auto rounded-xl bg-hundido p-3 text-xs">{JSON.stringify(e.detalle, null, 2)}</pre>
                    </details>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-6 flex items-center gap-3 text-sm">
              {pagina > 1 && <Link href={enlace(pagina - 1)} className={clasesBoton("secundario", "", "sm")}>{a.anterior}</Link>}
              <span className="text-suave">{a.pagina} {pagina}</span>
              {hayMas && <Link href={enlace(pagina + 1)} className={clasesBoton("secundario", "", "sm")}>{a.siguiente}</Link>}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
