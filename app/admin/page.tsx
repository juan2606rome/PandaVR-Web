import { fechaHora } from "@/lib/fecha";
import type { Metadata } from "next";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import AdminNav from "@/components/AdminNav";
import Boton from "@/components/Boton";
import EliminarDialogo from "@/components/EliminarDialogo";
import { exigirAdmin } from "@/lib/admin";
import { obtenerIdioma } from "@/lib/i18n";
import { cambiarPlan, eliminarUsuario, restaurarPremium, revocarDispositivo } from "./acciones";

type Eliminada = { creado: string; email: string | null; detalle: { plan?: string; referencias?: { referencia: string; estado: string }[] } | null };

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await obtenerIdioma()).t.admin.titulo, robots: { index: false } };
}

const th = "py-2 pr-4 font-medium text-tenue";
const td = "py-2 pr-4 align-top";

export default async function Usuarios({ searchParams }: PageProps<"/admin">) {
  const { admin } = await exigirAdmin();
  const { idioma, t } = await obtenerIdioma();
  const a = t.admin;
  const q = String((await searchParams).q ?? "").trim().toLowerCase();
  const fecha = (v: string | null) => (v ? fechaHora(v, idioma) : "—");

  // shortcut: solo se leen los primeros 1000 usuarios; con más, buscar con una función SQL.
  const { data } = await admin.auth.admin.listUsers({ perPage: 1000 });
  const usuarios = (data?.users ?? [])
    .filter((u) => !q || u.email?.toLowerCase().includes(q))
    .sort((x, y) => y.created_at.localeCompare(x.created_at))
    .slice(0, 10);
  // Cuentas eliminadas que coinciden con la búsqueda y tenían Premium (pagado o dado): aviso y restauración.
  const buscada = q.replace(/[%_,()\\]/g, "");
  const eliminadas: Eliminada[] = buscada
    ? ((await admin.from("registro").select("creado,email,detalle").eq("tipo", "cuenta_eliminada").ilike("email", `%${buscada}%`).order("creado", { ascending: false }).limit(5)).data ?? [])
    : [];
  const ids = usuarios.map((u) => u.id);
  const [lic, disp, pagos, tel] = ids.length
    ? await Promise.all([
        admin.from("licencias").select("user_id,plan,origen").in("user_id", ids),
        admin.from("dispositivos").select("id,user_id,nombre,plataforma,ultimo_uso,revocado").in("user_id", ids),
        admin
          .from("pagos")
          .select("user_id,proveedor,referencia,monto_centavos,moneda,estado,creado")
          .in("user_id", ids)
          .order("creado", { ascending: false }),
        Promise.all(
          ids.map((id) =>
            admin
              .from("telemetria")
              .select("id,creado,tipo,version,so,dispositivo")
              .eq("user_id", id)
              .eq("origen", "pc")
              .order("creado", { ascending: false })
              .limit(20),
          ),
        ),
      ])
    : [null, null, null, []];

  return (
    <>
      <EncabezadoPagina titulo={a.titulo} descripcion={a.descripcion} />
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <AdminNav actual="usuarios" />
          <form className="mb-6 flex max-w-xl gap-3" role="search">
            <input name="q" defaultValue={q} placeholder={a.buscar} aria-label={a.buscar} className="campo" />
            <Boton type="submit">{a.buscarBoton}</Boton>
          </form>
          {eliminadas.map((e) => {
            const pagadas = (e.detalle?.referencias ?? []).filter((r) => r.estado === "aprobado");
            if (!pagadas.length && e.detalle?.plan !== "premium") return null;
            const aviso = (pagadas.length ? a.eliminadaPagado : a.eliminadaPremium)
              .replace("{fecha}", fecha(e.creado))
              .replace("{ref}", pagadas.map((r) => r.referencia).join(", "));
            const actual = usuarios.find((u) => u.email?.toLowerCase() === e.email?.toLowerCase());
            return (
              <div key={e.creado + e.email} role="status" className="panel mb-6 flex flex-wrap items-center justify-between gap-4 border border-error/40 p-6">
                <p className="break-words">
                  <strong className="font-medium">{e.email}</strong>: {aviso}
                </p>
                {actual && (
                  <form action={restaurarPremium.bind(null, actual.id)}>
                    <Boton type="submit">{a.restaurarPremium}</Boton>
                  </form>
                )}
              </div>
            );
          })}
          {usuarios.length === 0 && eliminadas.length === 0 && <p className="text-suave">{a.sinResultados}</p>}
          <div className="space-y-6">
            {usuarios.map((u, i) => {
              const plan = lic?.data?.find((l) => l.user_id === u.id)?.plan ?? "gratis";
              const misDisp = disp?.data?.filter((d) => d.user_id === u.id) ?? [];
              const misPagos = pagos?.data?.filter((p) => p.user_id === u.id) ?? [];
              const misEventos = tel[i]?.data ?? [];
              return (
                <article key={u.id} className="panel space-y-6 p-8">
                  <div>
                    <h2 className="t-tarjeta break-all">{u.email}</h2>
                    <dl className="mt-3 grid gap-x-8 gap-y-1 text-sm sm:grid-cols-2">
                      <div><dt className="inline text-tenue">{a.creado}: </dt><dd className="inline">{fecha(u.created_at)}</dd></div>
                      <div><dt className="inline text-tenue">{a.proveedor}: </dt><dd className="inline">{u.app_metadata?.provider === "google" ? "google" : "email"}</dd></div>
                      <div><dt className="inline text-tenue">{a.confirmado}: </dt><dd className="inline">{u.email_confirmed_at ? a.si : a.no}</dd></div>
                      <div><dt className="inline text-tenue">{a.plan}: </dt><dd className="inline font-medium">{plan}</dd></div>
                    </dl>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <form action={cambiarPlan.bind(null, u.id, "premium")}>
                      <Boton type="submit" disabled={plan === "premium"}>{a.darPremium}</Boton>
                    </form>
                    <form action={cambiarPlan.bind(null, u.id, "gratis")}>
                      <Boton type="submit" variante="secundario" disabled={plan !== "premium"}>{a.quitarPremium}</Boton>
                    </form>
                    <EliminarDialogo boton={a.eliminarUsuario} alConfirmar={eliminarUsuario.bind(null, u.id)} />
                  </div>

                  <div>
                    <h3 className="font-medium">{a.dispositivos}</h3>
                    {misDisp.length === 0 ? (
                      <p className="mt-2 text-sm text-suave">{a.sinDispositivos}</p>
                    ) : (
                      <ul className="mt-2 divide-y divide-linea text-sm">
                        {misDisp.map((d) => (
                          <li key={d.id} className="flex items-center justify-between gap-4 py-2">
                            <span>
                              {d.nombre || "—"} · {d.plataforma || "—"} · {fecha(d.ultimo_uso)}
                              {d.revocado && ` · ${a.revocado}`}
                            </span>
                            {!d.revocado && (
                              <form action={revocarDispositivo.bind(null, d.id)}>
                                <button type="submit" className="enlace">{a.revocar}</button>
                              </form>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="overflow-x-auto">
                    <h3 className="font-medium">{a.pagos}</h3>
                    {misPagos.length === 0 ? (
                      <p className="mt-2 text-sm text-suave">{a.sinPagos}</p>
                    ) : (
                      <table className="mt-2 w-full text-left text-sm">
                        <thead><tr><th className={th}>{a.proveedor}</th><th className={th}>{a.referencia}</th><th className={th}>{a.monto}</th><th className={th}>{a.estado}</th><th className={th}>{a.fecha}</th></tr></thead>
                        <tbody className="divide-y divide-linea">
                          {misPagos.map((p) => (
                            <tr key={p.referencia}>
                              <td className={td}>{p.proveedor}</td>
                              <td className={`${td} break-all`}>{p.referencia}</td>
                              <td className={`${td} whitespace-nowrap`}>{(p.monto_centavos / 100).toFixed(2)} {p.moneda}</td>
                              <td className={td}>{p.estado}</td>
                              <td className={`${td} whitespace-nowrap`}>{fecha(p.creado)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>

                  <div className="overflow-x-auto">
                    <h3 className="font-medium">{a.eventosPc}</h3>
                    {misEventos.length === 0 ? (
                      <p className="mt-2 text-sm text-suave">{a.sinEventos}</p>
                    ) : (
                      <table className="mt-2 w-full text-left text-sm">
                        <thead><tr><th className={th}>{a.fecha}</th><th className={th}>{a.tipo}</th><th className={th}>{a.version}</th><th className={th}>OS</th><th className={th}>{a.dispositivo}</th></tr></thead>
                        <tbody className="divide-y divide-linea">
                          {misEventos.map((e) => (
                            <tr key={e.id}>
                              <td className={`${td} whitespace-nowrap`}>{fecha(e.creado)}</td>
                              <td className={td}>{e.tipo}</td>
                              <td className={td}>{e.version ?? "—"}</td>
                              <td className={td}>{e.so ?? "—"}</td>
                              <td className={td}>{e.dispositivo ?? "—"}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
