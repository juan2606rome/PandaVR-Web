import { createServerClient } from "@supabase/ssr";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { configurado } from "./supabase";

/** Solo servidor. Ninguna función lee el entorno al importar el módulo. */

export const MENSAJE_NO_CONFIGURADO = "Cuentas no disponibles todavía";

/** Respuesta 503 estándar cuando falta configuración. */
export function noConfigurado(mensaje = MENSAJE_NO_CONFIGURADO) {
  return NextResponse.json({ error: "no_configurado", mensaje }, { status: 503 });
}

/** URL pública del sitio, sin barra final. */
export function urlSitio(req: Request): string {
  return (process.env.NEXT_PUBLIC_SITIO_URL || new URL(req.url).origin).replace(/\/$/, "");
}

/** Cliente con la sesión de las cookies (rutas y componentes de servidor). */
export async function clienteServidor(): Promise<SupabaseClient | null> {
  if (!configurado()) return null;
  const almacen = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => almacen.getAll(),
      setAll: (lista) => {
        try {
          lista.forEach(({ name, value, options }) => almacen.set(name, value, options));
        } catch {
          // Llamado desde un Server Component: las cookies no se pueden escribir.
        }
      },
    },
  });
}

/** Cliente con service role: salta RLS. Nunca exponer al navegador. */
export function clienteAdmin(): SupabaseClient | null {
  if (!configurado() || !process.env.SUPABASE_SERVICE_ROLE_KEY) return null;
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** Usuario dueño del `Authorization: Bearer <access_token>`, o null. */
export async function usuarioDeBearer(req: Request): Promise<{ id: string; email: string } | null> {
  const token = /^Bearer (.+)$/i.exec(req.headers.get("authorization") ?? "")?.[1];
  const admin = clienteAdmin();
  if (!token || !admin) return null;
  const { data, error } = await admin.auth.getUser(token);
  if (error || !data.user) return null;
  return { id: data.user.id, email: data.user.email ?? "" };
}
