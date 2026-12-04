import { createHash, timingSafeEqual } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { PRECIO_COP_CENTAVOS, PRECIO_USD } from "./datos";
import { registrar } from "./registro";

/** Pagos (solo servidor): Wompi (COP) y PayPal Orders v2 (USD). */

export type Proveedor = "wompi" | "paypal";

// Respuestas de PayPal: JSON sin esquema fijo.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Json = any;

const PRECIO_USD_CENTAVOS = Math.round(Number(PRECIO_USD) * 100);

export const sha256hex = (s: string) => createHash("sha256").update(s).digest("hex");

/** Comparación en tiempo constante de dos cadenas. */
export function iguales(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/**
 * Marca el pago como aprobado y concede Premium. Idempotente: solo la primera
 * llamada que cambia la fila concede la licencia. Devuelve true si la concedió.
 */
export async function marcarPremium(
  admin: SupabaseClient,
  proveedor: Proveedor,
  referencia: string,
  idTransaccion: string,
  montoCentavos: number,
  moneda: string,
): Promise<boolean> {
  const esperado = proveedor === "wompi" ? [PRECIO_COP_CENTAVOS, "COP"] : [PRECIO_USD_CENTAVOS, "USD"];
  if (montoCentavos !== esperado[0] || moneda !== esperado[1]) return false;
  const { data: pago } = await admin
    .from("pagos")
    .select("user_id, monto_centavos, moneda")
    .eq("proveedor", proveedor)
    .eq("referencia", referencia)
    .maybeSingle();
  if (!pago || Number(pago.monto_centavos) !== montoCentavos || pago.moneda !== moneda) return false;

  const ahora = new Date().toISOString();
  const { data: cambiadas } = await admin
    .from("pagos")
    .update({ estado: "aprobado", id_transaccion: idTransaccion, actualizado: ahora })
    .eq("proveedor", proveedor)
    .eq("referencia", referencia)
    .neq("estado", "aprobado")
    .select("id");
  if (!cambiadas?.length) return false;
  await admin.from("licencias").upsert({ user_id: pago.user_id, plan: "premium", origen: proveedor, actualizado: ahora });
  await registrar("premium_comprado", {
    userId: pago.user_id,
    actor: "sistema",
    detalle: { proveedor, referencia, monto_centavos: montoCentavos, moneda },
  });
  return true;
}

// ---- PayPal ----

export function paypalConfigurado() {
  return Boolean(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET);
}

const paypalBase = () =>
  process.env.PAYPAL_ENTORNO === "live" ? "https://api-m.paypal.com" : "https://api-m.sandbox.paypal.com";

async function paypalToken(): Promise<string> {
  const basico = Buffer.from(`${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`).toString("base64");
  const r = await fetch(`${paypalBase()}/v1/oauth2/token`, {
    method: "POST",
    headers: { Authorization: `Basic ${basico}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=client_credentials",
  });
  if (!r.ok) throw new Error("PayPal: no se pudo autenticar");
  return (await r.json()).access_token;
}

/** Llama a la API de PayPal. Devuelve estado HTTP y JSON (sin lanzar por 4xx). */
export async function paypalFetch(ruta: string, cuerpo?: unknown, metodo = cuerpo === undefined ? "GET" : "POST") {
  const r = await fetch(`${paypalBase()}${ruta}`, {
    method: metodo,
    headers: { Authorization: `Bearer ${await paypalToken()}`, "Content-Type": "application/json" },
    body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
  });
  return { status: r.status, json: (await r.json().catch(() => null)) as Json }
}

/** Aplica una orden de PayPal ya cobrada (COMPLETED, 3.00 USD, custom_id = dueño del pago). */
export async function aplicarOrdenPaypal(admin: SupabaseClient, orden: Json): Promise<boolean> {
  const unidad = orden?.purchase_units?.[0];
  const captura = unidad?.payments?.captures?.[0];
  if (orden?.status !== "COMPLETED" || captura?.status !== "COMPLETED") return false;
  if (captura.amount?.value !== PRECIO_USD || captura.amount?.currency_code !== "USD") return false;
  const { data: pago } = await admin
    .from("pagos")
    .select("user_id")
    .eq("proveedor", "paypal")
    .eq("referencia", orden.id)
    .maybeSingle();
  if (!pago || pago.user_id !== (unidad.custom_id ?? captura.custom_id)) return false;
  await marcarPremium(admin, "paypal", orden.id, captura.id, PRECIO_USD_CENTAVOS, "USD");
  return true; // ya aprobada antes también cuenta como aplicada
}
