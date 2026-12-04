import { NextResponse } from "next/server";
import { clienteAdmin, clienteServidor, noConfigurado } from "@/lib/supabase-servidor";

export const dynamic = "force-dynamic";

const CATEGORIAS = ["licencia_pago", "instalacion", "conexion", "cuenta", "otro"];
const malo = () => NextResponse.json({ error: "cuerpo_invalido" }, { status: 400 });

/** Crea un ticket de soporte. Con sesión, user_id y correo salen de la cuenta (no del cuerpo). */
export async function POST(req: Request) {
  const admin = clienteAdmin();
  if (!admin) return noConfigurado();
  const crudo = await req.text();
  if (crudo.length > 16 * 1024) return malo();
  let c: Record<string, unknown>;
  try {
    c = JSON.parse(crudo);
  } catch {
    return malo();
  }
  if (!c || typeof c !== "object") return malo();
  if (c.sitio_web) return malo(); // señuelo anti-bots

  const nombre = typeof c.nombre === "string" ? c.nombre.trim() : "";
  const mensaje = typeof c.mensaje === "string" ? c.mensaje.trim() : "";
  const categoria = typeof c.categoria === "string" ? c.categoria : "";
  let email = typeof c.email === "string" ? c.email.trim() : "";
  const { data } = (await (await clienteServidor())?.auth.getUser()) ?? { data: null };
  if (data?.user?.email) email = data.user.email;

  if (!nombre || nombre.length > 100 || !mensaje || mensaje.length > 4000) return malo();
  if (!CATEGORIAS.includes(categoria) || email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return malo();

  const { error } = await admin
    .from("soporte")
    .insert({ user_id: data?.user?.id ?? null, nombre, email, categoria, mensaje });
  if (error) return NextResponse.json({ error: "no_se_pudo_crear" }, { status: 500 });
  return new NextResponse(null, { status: 204 });
}
