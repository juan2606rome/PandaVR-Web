import { clienteAdmin } from "./supabase-servidor";

/**
 * Anota una acción en `registro` (solo servidor, service role). Nunca lanza: un fallo
 * del registro no debe romper la acción. Si falta el correo se busca por `userId`.
 */
export async function registrar(
  tipo: string,
  { userId, email, actor, detalle }: { userId?: string; email?: string; actor: string; detalle?: Record<string, unknown> },
) {
  try {
    const admin = clienteAdmin();
    if (!admin) return;
    if (!email && userId) email = (await admin.auth.admin.getUserById(userId)).data.user?.email ?? undefined;
    await admin.from("registro").insert({ tipo, user_id: userId ?? null, email: email ?? null, actor, detalle: detalle ?? null });
  } catch {
    // el registro es de mejor esfuerzo
  }
}
