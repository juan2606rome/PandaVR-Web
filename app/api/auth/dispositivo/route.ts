import { createHash, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { crearPase } from "@/lib/pase";
import { registrar } from "@/lib/registro";
import { clienteAdmin, noConfigurado, urlSitio, usuarioDeBearer } from "@/lib/supabase-servidor";

export const dynamic = "force-dynamic";

/**
 * Inicio de sesión de la app de PC con código de dispositivo.
 * Protocolo y estados: Cerebro/01-Arquitectura/Cuentas-y-licencia.md
 */

const ALFABETO = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const EXPIRA_S = 600;
const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");
const cadena = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const error = (e: string, status: number) => NextResponse.json({ error: e }, { status });

function generarCodigo() {
  const c = Array.from({ length: 8 }, () => ALFABETO[randomInt(ALFABETO.length)]).join("");
  return `${c.slice(0, 4)}-${c.slice(4)}`;
}

/** "abcd2345" o "ABCD-2345" -> "ABCD-2345"; null si no es válido. */
function normalizar(v: unknown) {
  const c = cadena(v, 20).toUpperCase().replace(/-/g, "");
  return new RegExp(`^[${ALFABETO}]{8}$`).test(c) ? `${c.slice(0, 4)}-${c.slice(4)}` : null;
}

export async function POST(req: Request) {
  const admin = clienteAdmin();
  if (!admin) return noConfigurado();
  const cuerpo = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const accion = cuerpo?.accion;

  if (accion === "iniciar") {
    const dispositivo_id = cadena(cuerpo?.dispositivo_id, 64);
    if (!dispositivo_id) return error("dispositivo_invalido", 400);
    const sondeo_token = randomBytes(32).toString("base64url");
    for (let i = 0; i < 3; i++) {
      const codigo = generarCodigo();
      const { error: e } = await admin.from("codigos_dispositivo").insert({
        codigo,
        sondeo_hash: sha256(sondeo_token),
        dispositivo_id,
        nombre: cadena(cuerpo?.nombre, 64) || null,
        plataforma: cadena(cuerpo?.plataforma, 16) || "pc",
        expira: new Date(Date.now() + EXPIRA_S * 1000).toISOString(),
      });
      if (!e) {
        return NextResponse.json({
          codigo,
          sondeo_token,
          url: `${urlSitio(req)}/auth/dispositivo?codigo=${codigo}`,
          intervalo: 5,
          expira_en: EXPIRA_S,
        });
      }
      if (e.code !== "23505") break; // solo reintenta si el código ya existía
    }
    return error("no_se_pudo_crear", 500);
  }

  const codigo = normalizar(cuerpo?.codigo);
  if (!codigo) return error("codigo_invalido", 400);
  const { data: fila } = await admin.from("codigos_dispositivo").select("*").eq("codigo", codigo).maybeSingle();
  const vencido = !fila || Date.now() > new Date(fila.expira).getTime();

  if (accion === "aprobar" || accion === "rechazar") {
    const usuario = await usuarioDeBearer(req);
    if (!usuario) return error("no_autenticado", 401);
    if (vencido || fila.estado !== "pendiente") return error("expirado", 410);
    await admin
      .from("codigos_dispositivo")
      .update({ estado: accion === "aprobar" ? "aprobado" : "rechazado", user_id: usuario.id })
      .eq("codigo", codigo)
      .eq("estado", "pendiente");
    if (accion === "aprobar") {
      await registrar("dispositivo_vinculado", {
        userId: usuario.id,
        email: usuario.email,
        actor: "usuario",
        detalle: { dispositivo_id: fila.dispositivo_id, nombre: fila.nombre, plataforma: fila.plataforma },
      });
    }
    return NextResponse.json({ ok: true });
  }

  if (accion === "sondear") {
    const token = cadena(cuerpo?.sondeo_token, 128);
    if (!fila) return NextResponse.json({ estado: "expirado" });
    const a = Buffer.from(sha256(token));
    const b = Buffer.from(fila.sondeo_hash);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return error("token_invalido", 403);
    if (fila.estado === "consumido" || vencido) return NextResponse.json({ estado: "expirado" });
    if (fila.estado !== "aprobado") return NextResponse.json({ estado: fila.estado });

    let pase: string;
    try {
      pase = await crearPase(admin, fila.user_id, fila.dispositivo_id);
    } catch {
      return noConfigurado();
    }
    // Consumir primero: si otra petición ya lo hizo, no se entrega dos veces.
    const { data: consumido } = await admin
      .from("codigos_dispositivo")
      .update({ estado: "consumido" })
      .eq("codigo", codigo)
      .eq("estado", "aprobado")
      .select("codigo");
    if (!consumido?.length) return NextResponse.json({ estado: "expirado" });
    await admin.from("dispositivos").upsert(
      {
        user_id: fila.user_id,
        dispositivo_id: fila.dispositivo_id,
        nombre: fila.nombre,
        plataforma: fila.plataforma,
        ultimo_uso: new Date().toISOString(),
        revocado: false,
      },
      { onConflict: "user_id,dispositivo_id" },
    );
    return NextResponse.json({ estado: "aprobado", pase });
  }

  return error("accion_desconocida", 400);
}

export function GET() {
  return new Response(null, { status: 405, headers: { Allow: "POST" } });
}
