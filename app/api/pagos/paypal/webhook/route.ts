import { NextResponse } from "next/server";
import { aplicarOrdenPaypal, paypalConfigurado, paypalFetch } from "@/lib/pagos";
import { clienteAdmin, noConfigurado } from "@/lib/supabase-servidor";

export const dynamic = "force-dynamic";

/** Respaldo: si el usuario no volvió a /cuenta, PayPal avisa del cobro. */
export async function POST(req: Request) {
  const admin = clienteAdmin();
  const webhookId = process.env.PAYPAL_WEBHOOK_ID;
  if (!admin || !webhookId || !paypalConfigurado()) return noConfigurado("Pagos no disponibles todavía");
  const evento = await req.json().catch(() => null);
  if (!evento) return new Response(null, { status: 400 });

  const h = req.headers;
  const verif = await paypalFetch("/v1/notifications/verify-webhook-signature", {
    auth_algo: h.get("paypal-auth-algo"),
    cert_url: h.get("paypal-cert-url"),
    transmission_id: h.get("paypal-transmission-id"),
    transmission_sig: h.get("paypal-transmission-sig"),
    transmission_time: h.get("paypal-transmission-time"),
    webhook_id: webhookId,
    webhook_event: evento,
  });
  if (verif.json?.verification_status !== "SUCCESS") return new Response(null, { status: 401 });

  const ordenId = evento.resource?.supplementary_data?.related_ids?.order_id;
  if (evento.event_type === "PAYMENT.CAPTURE.COMPLETED" && typeof ordenId === "string") {
    const { json } = await paypalFetch(`/v2/checkout/orders/${encodeURIComponent(ordenId)}`);
    await aplicarOrdenPaypal(admin, json);
  }
  return NextResponse.json({ ok: true });
}
