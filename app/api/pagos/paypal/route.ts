import { NextResponse } from "next/server";
import { PRECIO_USD } from "@/lib/datos";
import { paypalConfigurado, paypalFetch } from "@/lib/pagos";
import { clienteAdmin, noConfigurado, urlSitio, usuarioDeBearer } from "@/lib/supabase-servidor";

export const dynamic = "force-dynamic";

/** Crea la orden de PayPal y devuelve la URL de aprobación. */
export async function POST(req: Request) {
  const admin = clienteAdmin();
  if (!admin || !paypalConfigurado()) return noConfigurado("Pagos no disponibles todavía");
  const usuario = await usuarioDeBearer(req);
  if (!usuario) return NextResponse.json({ error: "no_autenticado" }, { status: 401 });

  const sitio = urlSitio(req);
  const { status, json } = await paypalFetch("/v2/checkout/orders", {
    intent: "CAPTURE",
    purchase_units: [{ custom_id: usuario.id, amount: { currency_code: "USD", value: PRECIO_USD } }],
    application_context: { return_url: `${sitio}/cuenta?pago=paypal`, cancel_url: `${sitio}/cuenta`, user_action: "PAY_NOW" },
  });
  const url = json?.links?.find((l: { rel: string }) => l.rel === "approve")?.href;
  if (status >= 300 || !json?.id || !url) return NextResponse.json({ error: "paypal_error" }, { status: 502 });

  const { error } = await admin.from("pagos").insert({
    user_id: usuario.id,
    proveedor: "paypal",
    referencia: json.id,
    monto_centavos: Math.round(Number(PRECIO_USD) * 100),
    moneda: "USD",
  });
  if (error) return NextResponse.json({ error: "no_se_pudo_crear" }, { status: 500 });
  return NextResponse.json({ url });
}
