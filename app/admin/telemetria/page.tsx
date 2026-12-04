import type { Metadata } from "next";
import Link from "next/link";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import AdminNav from "@/components/AdminNav";
import Boton, { clasesBoton } from "@/components/Boton";
import { exigirAdmin } from "@/lib/admin";
import { obtenerIdioma } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await obtenerIdioma()).t.admin.telemetria, robots: { index: false } };
}

const ORIGENES = ["pc", "celular"] as const;
const TIPOS = ["inicio", "error", "rendimiento"] as const;
const POR_PAGINA = 25;
const haceUnaSemana = () => new Date(Date.now() - 7 * 864e5).toISOString();
const th = "py-2 pr-4 font-medium text-tenue";
const td = "py-2 pr-4 align-top";

/** Línea que identifica un error: la primera, o la última si es un traceback de Python (la primera es siempre el encabezado). */
function claveError(datos: Record<string, unknown> | null) {
  const texto = String(datos?.traceback ?? datos?.stack ?? datos?.error ?? datos?.mensaje ?? "").trim();
  const lineas = texto.split("\n").map((l) => l.trim()).filter(Boolean);
  if (!lineas.length) return "—";
  return (lineas[0].startsWith("Traceback") ? lineas.at(-1)! : lineas[0]).slice(0, 200);
}

export default async function Telemetria({ searchParams }: PageProps<"/admin/telemetria">) {
  const { admin } = await exigirAdmin();
  const { idioma, t } = await obtenerIdioma();
  const a = t.admin;
  const sp = await searchParams;
  const origen = ORIGENES.find((o) => o === sp.origen);
  const tipo = TIPOS.find((x) => x === sp.tipo);
  const pagina = Math.max(1, Math.floor(Number(sp.pagina)) || 1);
  const desde = haceUnaSemana();

  let lista = admin
    .from("telemetria")
    .select("id,creado,origen,tipo,version,so,dispositivo,datos", { count: "exact" })
    .order("creado", { ascending: false })
    .range((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA - 1);
  if (origen) lista = lista.eq("origen", origen);
  if (tipo) lista = lista.eq("tipo", tipo);

  // shortcut: los conteos leen hasta 10.000 filas de la semana; con más volumen, pasar a una vista SQL.
  const [semana, errores, eventos] = await Promise.all([
    admin.from("telemetria").select("origen,tipo,instalacion").gte("creado", desde).limit(10000),
    admin.from("telemetria").select("datos").eq("tipo", "error").gte("creado", desde).limit(5000),
    lista,
  ]);

  const filas = semana.data ?? [];
  const cuenta = (o: string, x: string) => filas.filter((f) => f.origen === o && f.tipo === x).length;
  const instalaciones = new Set(filas.map((f) => f.instalacion)).size;
  const grupos = new Map<string, number>();
  for (const e of errores.data ?? []) {
    const k = claveError(e.datos);
    grupos.set(k, (grupos.get(k) ?? 0) + 1);
  }
  const ordenados = [...grupos].sort((x, y) => y[1] - x[1]).slice(0, 20);
  const hayMas = (eventos.count ?? 0) > pagina * POR_PAGINA;
  const enlace = (p: number) => {
    const qs = new URLSearchParams({ ...(origen && { origen }), ...(tipo && { tipo }), pagina: String(p) });
    return `/admin/telemetria?${qs}`;
  };

  return (
    <>
      <EncabezadoPagina titulo={a.telemetria} descripcion={a.descripcion} />
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-6xl space-y-6 px-6 md:px-8">
          <AdminNav actual="telemetria" />

          <div className="panel overflow-x-auto p-8">
            <h2 className="t-tarjeta">{a.ultimos7}</h2>
            <table className="mt-4 w-full text-left text-sm">
              <thead>
                <tr>
                  <th className={th}>{a.origen}</th>
                  {TIPOS.map((x) => <th key={x} className={th}>{x}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-linea">
                {ORIGENES.map((o) => (
                  <tr key={o}>
                    <th scope="row" className={`${td} font-medium`}>{o}</th>
                    {TIPOS.map((x) => <td key={x} className={`${td} tabular-nums`}>{cuenta(o, x)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm text-suave">{a.instalaciones}: <strong className="font-medium text-tinta">{instalaciones}</strong></p>
          </div>

          <div className="panel overflow-x-auto p-8">
            <h2 className="t-tarjeta">{a.errores}</h2>
            {ordenados.length === 0 ? (
              <p className="mt-3 text-sm text-suave">{a.sinErrores}</p>
            ) : (
              <table className="mt-4 w-full text-left text-sm">
                <thead><tr><th className={th}>{a.veces}</th><th className={th}>{a.errores}</th></tr></thead>
                <tbody className="divide-y divide-linea">
                  {ordenados.map(([k, n]) => (
                    <tr key={k}><td className={`${td} tabular-nums`}>{n}</td><td className={`${td} break-all`}>{k}</td></tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="panel p-8">
            <h2 className="t-tarjeta">{a.ultimosEventos}</h2>
            <form className="mt-4 flex flex-wrap items-end gap-3">
              <label className="text-sm text-suave">
                {a.origen}
                <select name="origen" defaultValue={origen ?? ""} className="campo mt-1">
                  <option value="">{a.todos}</option>
                  {ORIGENES.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </label>
              <label className="text-sm text-suave">
                {a.tipo}
                <select name="tipo" defaultValue={tipo ?? ""} className="campo mt-1">
                  <option value="">{a.todos}</option>
                  {TIPOS.map((x) => <option key={x} value={x}>{x}</option>)}
                </select>
              </label>
              <Boton type="submit">{a.filtrar}</Boton>
            </form>
            {(eventos.data ?? []).length === 0 ? (
              <p className="mt-4 text-sm text-suave">{a.sinEventos}</p>
            ) : (
              <ul className="mt-4 divide-y divide-linea text-sm">
                {eventos.data!.map((e) => (
                  <li key={e.id}>
                    <details className="group py-2">
                      <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                        <span className="text-tenue">{new Date(e.creado).toLocaleString(idioma)}</span> · {e.origen} · <strong className="font-medium">{e.tipo}</strong> · {e.version ?? "—"} · {e.so ?? "—"} · {e.dispositivo ?? "—"}
                      </summary>
                      <pre className="mt-2 max-h-80 overflow-auto rounded-xl bg-hundido p-3 text-xs">{JSON.stringify(e.datos, null, 2)}</pre>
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
