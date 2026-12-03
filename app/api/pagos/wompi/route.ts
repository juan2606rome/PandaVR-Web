import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { PRECIO_COP_CENTAVOS } from "@/lib/datos";
import { sha256hex } from "@/lib/pagos";
import { clienteAdmin, noConfigurado, urlSitio, usuarioDeBearer } from "@/lib/supabase-servidor";

export const dynamic = "force-dynamic";

/** Crea el pago pendiente y devuelve la URL firmada del checkout de Wompi. */
export async function POST(req: Request) {
  const admin = clienteAdmin();
  const { WOMPI_PUBLIC_KEY: llave, WOMPI_INTEGRITY_SECRET: secreto } = process.env;
  if (!admin || !llave || !secreto) return noConfigurado("Pagos no disponibles todavía");
  const usuario = await usuarioDeBearer(req);
  if (!usuario) return NextResponse.json({ error: "no_autenticado" }, { status: 401 });

  const referencia = `pv_${randomUUID()}`;
  const { error } = await admin.from("pagos").insert({
    user_id: usuario.id,
    proveedor: "wompi",
    referencia,
    monto_centavos: PRECIO_COP_CENTAVOS,
    moneda: "COP",
  });
  if (error) return NextResponse.json({ error: "no_se_pudo_crear" }, { status: 500 });

  const params = new URLSearchParams({
    "public-key": llave,
    currency: "COP",
    "amount-in-cents": String(PRECIO_COP_CENTAVOS),
    reference: referencia,
    "signature:integrity": sha256hex(`${referencia}${PRECIO_COP_CENTAVOS}COP${secreto}`),
    "redirect-url": `${urlSitio(req)}/cuenta?pago=wompi`,
  });
  return NextResponse.json({ url: `https://checkout.wompi.co/p/?${params}` });
}
