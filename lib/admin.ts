import { notFound } from "next/navigation";
import { clienteAdmin, clienteServidor } from "./supabase-servidor";

/**
 * Puerta del panel de administración (solo servidor): sesión válida, correo confirmado
 * y presente en ADMIN_EMAILS (separado por comas). Si no, 404 (no 403) para no revelar la ruta.
 * Llamar al inicio de CADA página y acción de /admin.
 */
export async function exigirAdmin() {
  const permitidos = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((c) => c.trim().toLowerCase())
    .filter(Boolean);
  const admin = clienteAdmin();
  const { data } = (await (await clienteServidor())?.auth.getUser()) ?? { data: null };
  const correo = data?.user?.email?.toLowerCase();
  if (!admin || !data?.user?.email_confirmed_at || !correo || !permitidos.includes(correo)) notFound();
  return { admin, correo };
}
