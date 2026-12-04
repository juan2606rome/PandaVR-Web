"use server";

import { revalidatePath } from "next/cache";
import { exigirAdmin } from "@/lib/admin";

/** Acciones del panel. Cada una vuelve a comprobar que quien llama es admin. */

export async function cambiarPlan(userId: string, plan: "gratis" | "premium") {
  const { admin, correo } = await exigirAdmin();
  // `origen` deja constancia de quién hizo el cambio.
  await admin
    .from("licencias")
    .upsert({ user_id: userId, plan, origen: `admin:${correo}`, actualizado: new Date().toISOString() });
  revalidatePath("/admin");
}

export async function revocarDispositivo(id: string) {
  const { admin } = await exigirAdmin();
  await admin.from("dispositivos").update({ revocado: true }).eq("id", id);
  revalidatePath("/admin");
}

export async function eliminarUsuario(userId: string) {
  const { admin } = await exigirAdmin();
  const { error } = await admin.auth.admin.deleteUser(userId);
  if (error) throw new Error(error.message);
  revalidatePath("/admin");
}
