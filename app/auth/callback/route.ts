import { NextResponse } from "next/server";
import { clienteServidor } from "@/lib/supabase-servidor";

export const dynamic = "force-dynamic";

/** Intercambia el código de OAuth / confirmación de correo por la sesión y redirige. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const next = url.searchParams.get("next") ?? "";
  const destino = next.startsWith("/") && !next.startsWith("//") ? next : "/cuenta";
  const code = url.searchParams.get("code");
  const supabase = await clienteServidor();
  if (supabase && code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(destino, url.origin));
  }
  return NextResponse.redirect(new URL("/iniciar-sesion", url.origin));
}
