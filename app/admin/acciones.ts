"use server";

import { revalidatePath } from "next/cache";
import { exigirAdmin } from "@/lib/admin";
import { registrar } from "@/lib/registro";

/** Acciones del panel. Cada una vuelve a comprobar que quien llama es admin y deja constancia en `registro`. */

async function ponerPlan(userId: string, plan: "gratis" | "premium", tipo: string) {
  const { admin, correo } = await exigirAdmin();
  // `origen` deja constancia de quién hizo el cambio.
  await admin
    .from("licencias")
    .upsert({ user_id: userId, plan, origen: `admin:${correo}`, actualizado: new Date().toISOString() });
  await registrar(tipo, { userId, actor: `admin:${correo}` });
  revalidatePath("/admin");
}

export async function cambiarPlan(userId: string, plan: "gratis" | "premium") {
  await ponerPlan(userId, plan, plan === "premium" ? "premium_admin_dado" : "premium_admin_quitado");
}

export async function restaurarPremium(userId: string) {
  await ponerPlan(userId, "premium", "premium_admin_restaurado");
}

export async function revocarDispositivo(id: string) {
  const { admin, correo } = await exigirAdmin();
  const { data } = await admin.from("dispositivos").update({ revocado: true }).eq("id", id).select("user_id,nombre").maybeSingle();
  await registrar("dispositivo_revocado", { userId: data?.user_id, actor: `admin:${correo}`, detalle: { id, nombre: data?.nombre } });
  revalidatePath("/admin");
}

export async function eliminarUsuario(userId: string) {
  const { admin, correo } = await exigirAdmin();
  const email = (await admin.auth.admin.getUserById(userId)).data.user?.email;
  const { error } = await admin.auth.admin.deleteUser(userId);
  if (error) throw new Error(error.message);
  await registrar("usuario_eliminado_admin", { userId, email, actor: `admin:${correo}` });
  revalidatePath("/admin");
}

export async function estadoSoporte(id: number, estado: "abierto" | "resuelto") {
  const { admin } = await exigirAdmin();
  await admin.from("soporte").update({ estado }).eq("id", id);
  revalidatePath("/admin/soporte");
}

export async function notaSoporte(id: number, datos: FormData) {
  const { admin } = await exigirAdmin();
  await admin.from("soporte").update({ nota_admin: String(datos.get("nota") ?? "").slice(0, 2000) }).eq("id", id);
  revalidatePath("/admin/soporte");
}
