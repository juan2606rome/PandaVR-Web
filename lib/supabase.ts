import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

/** Código seguro para el navegador. Lo del servidor está en `supabase-servidor.ts`. */

/** ¿Hay variables públicas de Supabase? Sin ellas las cuentas no están disponibles. */
export function configurado(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

let cliente: SupabaseClient | null = null;

/** Cliente del navegador (singleton), o null si no hay configuración. */
export function clienteNavegador(): SupabaseClient | null {
  if (!configurado()) return null;
  cliente ??= createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  return cliente;
}
