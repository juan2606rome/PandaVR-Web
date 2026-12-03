import { NextResponse } from "next/server";
import { aplicarOrdenPaypal, paypalConfigurado, paypalFetch } from "@/lib/pagos";
import { clienteAdmin, noConfigurado, usuarioDeBearer } from "@/lib/supabase-servidor";

export const dynamic = "force-dynamic";

/** Captura la orden aprobada (al volver de PayPal) y concede Premium. */
export async function POST(req: Request) {
  const admin = clienteAdmin();
  if (!admin || !paypalConfigurado()) return noConfigurado("Pagos no disponibles todavía");
  const usuario = await usuarioDeBearer(req);
  if (!usuario) return NextResponse.json({ error: "no_autenticado" }, { status: 401 });
  const cuerpo = (await req.json().catch(() => null)) as { orderId?: unknown } | null;
  const orderId = typeof cuerpo?.orderId === "string" ? cuerpo.orderId : "";
  if (!/^[A-Z0-9]{10,40}$/i.test(orderId)) return NextResponse.json({ error: "orden_invalida" }, { status: 400 });

  const { data: pago } = await admin
    .from("pagos")
    .select("user_id")
    .eq("proveedor", "paypal")
    .eq("referencia", orderId)
    .maybeSingle();
  if (!pago || pago.user_id !== usuario.id) return NextResponse.json({ error: "orden_desconocida" }, { status: 404 });

  let r = await paypalFetch(`/v2/checkout/orders/${orderId}/capture`, {});
  if (r.status === 422 && JSON.stringify(r.json).includes("ORDER_ALREADY_CAPTURED")) {
    r = await paypalFetch(`/v2/checkout/orders/${orderId}`);
  }
  if (r.status >= 300 || !(await aplicarOrdenPaypal(admin, r.json))) {
    return NextResponse.json({ error: "pago_no_completado" }, { status: 402 });
  }
  return NextResponse.json({ ok: true, plan: "premium" });
}
