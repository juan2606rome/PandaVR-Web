import { NextResponse } from "next/server";
import { clienteAdmin, clienteServidor, noConfigurado } from "@/lib/supabase-servidor";

export const dynamic = "force-dynamic";

/** Elimina la cuenta de la sesión actual (verificada en el servidor) y cierra la sesión. */
export async function POST() {
  const admin = clienteAdmin();
  const supabase = await clienteServidor();
  if (!admin || !supabase) return noConfigurado();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return NextResponse.json({ error: "no_autenticado" }, { status: 401 });
  const { error } = await admin.auth.admin.deleteUser(data.user.id);
  if (error) return NextResponse.json({ error: "no_se_pudo_eliminar" }, { status: 500 });
  await supabase.auth.signOut().catch(() => {}); // el usuario ya no existe: solo limpia las cookies
  return new NextResponse(null, { status: 204 });
}
