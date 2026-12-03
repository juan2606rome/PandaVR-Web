/**
 * STUB de pagos. Pasarela prevista: Lemon Squeezy (Merchant of Record: cobra y
 * gestiona impuestos; Stripe no opera en Colombia). Sin claves en esta fase.
 *
 * Flujo previsto:
 *  1. El usuario pulsa "Comprar Premium" y el cliente llama a un Route Handler.
 *  2. El servidor crea un checkout en Lemon Squeezy (API key en LEMONSQUEEZY_API_KEY,
 *     solo servidor) con el id de usuario de Supabase en `custom`, y devuelve la URL.
 *  3. Lemon Squeezy llama al webhook (order_created), el servidor verifica la firma
 *     con LEMONSQUEEZY_WEBHOOK_SECRET y marca la licencia en Postgres.
 *  4. /descargar y /cuenta leen la licencia desde Supabase.
 */
import type { Plan } from "./datos";

export type Licencia = { plan: Plan["id"]; desde?: string };

export type ResultadoCompra =
  | { estado: "redirigir"; url: string }
  | { estado: "pendiente"; mensaje: string };

/** TODO(supabase): leer la licencia real del usuario. Ahora todos son Gratis. */
export function obtenerLicencia(): Licencia {
  return { plan: "gratis" };
}

/** TODO(lemonsqueezy): crear checkout en servidor y devolver { estado: "redirigir", url }. */
export async function iniciarCompra(_plan: Plan["id"]): Promise<ResultadoCompra> {
  void _plan;
  return { estado: "pendiente", mensaje: "Los pagos todavía no están habilitados. Vuelve pronto." };
}
