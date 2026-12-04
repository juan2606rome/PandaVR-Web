import { NextResponse } from "next/server";
import { clienteServidor } from "@/lib/supabase-servidor";

export const dynamic = "force-dynamic";

/** Intercambia el código de OAuth / confirmación de correo por la sesión y redirige. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const next = url.searchParams.get("next") ?? "";
  const destino = next.startsWith("/") && !next.startsWith("//") ? next : "/cuenta";
  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const tipo = url.searchParams.get("type");
  // Recuperación: no se verifica aquí; /restablecer canjea el token solo al enviar la clave nueva.
  if (tokenHash && tipo === "recovery") {
    return NextResponse.redirect(new URL(`/restablecer?token_hash=${encodeURIComponent(tokenHash)}`, url.origin));
  }
  const supabase = await clienteServidor();
  if (supabase && code) {
    // Flujo PKCE (el de @supabase/ssr): confirmación de correo, OAuth y recuperación llegan con `code`.
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(destino, url.origin));
  } else if (supabase && tokenHash && (tipo === "signup" || tipo === "email")) {
    // Plantillas de correo con token_hash + type.
    const { error } = await supabase.auth.verifyOtp({ type: tipo, token_hash: tokenHash });
    if (!error) {
      const fin = new URL(destino, url.origin);
      fin.searchParams.set("aviso", "confirmada");
      return NextResponse.redirect(fin);
    }
  }
  return NextResponse.redirect(new URL("/iniciar-sesion", url.origin));
}
