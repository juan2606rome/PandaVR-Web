import { notFound } from "next/navigation";
import { clienteAdmin, clienteServidor } from "./supabase-servidor";

/** Quién es admin: sesión válida, correo confirmado y presente en ADMIN_EMAILS (separado por comas). Solo servidor. */
export async function datosAdmin() {
  const permitidos = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((c) => c.trim().toLowerCase())
    .filter(Boolean);
  const admin = clienteAdmin();
  if (!admin || !permitidos.length) return null; // sin lista no se consulta a Supabase
  const { data } = (await (await clienteServidor())?.auth.getUser()) ?? { data: null };
  const correo = data?.user?.email?.toLowerCase();
  return data?.user?.email_confirmed_at && correo && permitidos.includes(correo) ? { admin, correo } : null;
}

/**
 * Puerta del panel de administración: si no es admin, 404 (no 403) para no revelar la ruta.
 * Llamar al inicio de CADA página y acción de /admin.
 */
export async function exigirAdmin() {
  return (await datosAdmin()) ?? notFound();
}
