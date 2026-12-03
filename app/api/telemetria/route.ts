import { NextResponse } from "next/server";
import { verificarPase } from "@/lib/pase";
import { clienteAdmin } from "@/lib/supabase-servidor";

export const dynamic = "force-dynamic";

const MAX_BYTES = 16 * 1024;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const malo = () => NextResponse.json({ error: "cuerpo_invalido" }, { status: 400 });

/** Texto opcional recortado a 200 caracteres; undefined si no es texto. */
const texto = (v: unknown) => (typeof v === "string" ? v.slice(0, 200) : undefined);

/** Recibe telemetría técnica de las apps. 204 siempre que el cuerpo sea válido; el pase es opcional. */
export async function POST(req: Request) {
  const crudo = await req.text();
  if (Buffer.byteLength(crudo) > MAX_BYTES) return malo();
  let c: Record<string, unknown>;
  try {
    c = JSON.parse(crudo);
  } catch {
    return malo();
  }
  if (!c || typeof c !== "object" || Array.isArray(c)) return malo();
  const { instalacion, origen, tipo, datos } = c;
  if (typeof instalacion !== "string" || !UUID.test(instalacion)) return malo();
  if (origen !== "pc" && origen !== "celular") return malo();
  if (tipo !== "inicio" && tipo !== "error" && tipo !== "rendimiento") return malo();
  if (datos !== undefined && datos !== null && (typeof datos !== "object" || Array.isArray(datos))) return malo();

  const admin = clienteAdmin();
  if (!admin) return new NextResponse(null, { status: 204 });

  const pase = /^Bearer (.+)$/i.exec(req.headers.get("authorization") ?? "")?.[1];
  await admin.from("telemetria").insert({
    instalacion,
    user_id: (pase && verificarPase(pase)?.sub) || null,
    origen,
    version: texto(c.version),
    so: texto(c.so),
    dispositivo: texto(c.dispositivo),
    tipo,
    datos: datos ?? null,
  });
  return new NextResponse(null, { status: 204 });
}
