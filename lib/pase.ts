import { createPrivateKey, createPublicKey, sign, verify, type KeyObject } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";

/** Pase de licencia: JWT compacto EdDSA (Ed25519). Solo servidor. */

export type ClaimsPase = {
  iss: "pandavr";
  sub: string;
  email: string;
  plan: "gratis" | "premium";
  did: string;
  iat: number;
  exp: number;
  v: 1;
};

const DIAS_PASE = 30 * 24 * 3600;
const b64 = (b: Buffer | string) => Buffer.from(b).toString("base64url");

function clavePrivada(): KeyObject {
  const pem = process.env.PANDAVR_PASE_CLAVE_PRIVADA;
  if (!pem) throw new Error("Falta PANDAVR_PASE_CLAVE_PRIVADA");
  const texto = pem.replace(/\\n/g, "\n").trim().replace(/^["']|["']$/g, "");
  if (texto.includes("-----BEGIN")) return createPrivateKey(texto);
  // Se aceptó también solo el contenido (sin las líneas BEGIN/END): se envuelve como PKCS8.
  const cuerpo = texto.replace(/\s+/g, "").match(/.{1,64}/g)?.join("\n") ?? "";
  return createPrivateKey(`-----BEGIN PRIVATE KEY-----\n${cuerpo}\n-----END PRIVATE KEY-----\n`);
}

/** true si hay una clave privada válida para firmar. */
export function hayClaveFirma(): boolean {
  try {
    clavePrivada();
    return true;
  } catch {
    return false;
  }
}

/** Firma un pase. Lanza si no hay clave privada. */
export function firmarPase(claims: Omit<ClaimsPase, "iss" | "iat" | "exp" | "v">): string {
  const iat = Math.floor(Date.now() / 1000);
  const completo: ClaimsPase = { iss: "pandavr", ...claims, iat, exp: iat + DIAS_PASE, v: 1 };
  const datos = `${b64(JSON.stringify({ alg: "EdDSA", typ: "JWT", kid: "pv1" }))}.${b64(JSON.stringify(completo))}`;
  return `${datos}.${b64(sign(null, Buffer.from(datos), clavePrivada()))}`;
}

/** Con `permitirCaducado`, acepta un pase vencido hace menos de este tiempo (solo para renovar). */
const GRACIA_RENOVAR = 365 * 24 * 3600;

/** Devuelve los claims si la firma es válida y no ha caducado; si no, null. */
export function verificarPase(jwt: string, opciones?: { permitirCaducado?: boolean }): ClaimsPase | null {
  try {
    const [h, p, s, resto] = jwt.split(".");
    if (!h || !p || !s || resto !== undefined) return null;
    if (JSON.parse(Buffer.from(h, "base64url").toString()).alg !== "EdDSA") return null;
    const publica = createPublicKey(clavePrivada());
    if (!verify(null, Buffer.from(`${h}.${p}`), publica, Buffer.from(s, "base64url"))) return null;
    const c = JSON.parse(Buffer.from(p, "base64url").toString()) as ClaimsPase;
    const limite = Date.now() / 1000 - (opciones?.permitirCaducado ? GRACIA_RENOVAR : 0);
    return c.iss === "pandavr" && c.sub && c.did && c.exp > limite ? c : null;
  } catch {
    return null;
  }
}

/** Crea un pase con el plan actual de `licencias` del usuario. */
export async function crearPase(admin: SupabaseClient, userId: string, dispositivoId: string): Promise<string> {
  const [{ data: lic }, { data: u }] = await Promise.all([
    admin.from("licencias").select("plan").eq("user_id", userId).maybeSingle(),
    admin.auth.admin.getUserById(userId),
  ]);
  return firmarPase({
    sub: userId,
    email: u.user?.email ?? "",
    plan: lic?.plan === "premium" ? "premium" : "gratis",
    did: dispositivoId,
  });
}
