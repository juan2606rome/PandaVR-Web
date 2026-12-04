import { fechaHora } from "@/lib/fecha";
import type { Metadata } from "next";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import AdminNav from "@/components/AdminNav";
import { exigirAdmin } from "@/lib/admin";
import { obtenerIdioma } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await obtenerIdioma()).t.admin.pagos, robots: { index: false } };
}

const th = "py-2 pr-4 font-medium text-tenue";
const td = "py-2 pr-4 align-top";

export default async function Pagos() {
  const { admin } = await exigirAdmin();
  const { idioma, t } = await obtenerIdioma();
  const a = t.admin;
  const { data } = await admin
    .from("pagos")
    .select("user_id,proveedor,referencia,monto_centavos,moneda,estado,creado")
    .order("creado", { ascending: false })
    .limit(50);
  return (
    <>
      <EncabezadoPagina titulo={a.pagos} descripcion={a.ultimos50} />
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <AdminNav actual="pagos" />
          <div className="panel overflow-x-auto p-8">
            {(data ?? []).length === 0 ? (
              <p className="text-sm text-suave">{a.sinPagos}</p>
            ) : (
              <table className="w-full text-left text-sm">
                <thead>
                  <tr>
                    <th className={th}>{a.fecha}</th><th className={th}>{a.proveedor}</th><th className={th}>{a.referencia}</th>
                    <th className={th}>{a.monto}</th><th className={th}>{a.estado}</th><th className={th}>{a.usuario}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-linea">
                  {data!.map((p) => (
                    <tr key={`${p.proveedor}${p.referencia}`}>
                      <td className={`${td} whitespace-nowrap`}>{fechaHora(p.creado, idioma)}</td>
                      <td className={td}>{p.proveedor}</td>
                      <td className={`${td} break-all`}>{p.referencia}</td>
                      <td className={`${td} whitespace-nowrap`}>{(p.monto_centavos / 100).toFixed(2)} {p.moneda}</td>
                      <td className={td}>{p.estado}</td>
                      <td className={`${td} break-all`}>{p.user_id ? p.user_id.slice(0, 8) : "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
