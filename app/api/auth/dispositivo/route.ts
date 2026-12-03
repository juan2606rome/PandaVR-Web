import { NextResponse } from "next/server";

/**
 * Inicio de sesión desde la app de escritorio o del celular ("device code",
 * parecido a RFC 8628). STUB: no guarda nada todavía.
 *
 * Flujo previsto:
 *  1. La app llama POST { accion: "iniciar" }. El servidor crea un registro en
 *     Postgres con `codigo_dispositivo` (secreto largo, solo para la app),
 *     `codigo_usuario` (corto, para que lo vea la persona), caducidad de 10 min
 *     y estado "pendiente". Responde con ambos códigos y la URL de verificación.
 *  2. La app abre el navegador en `/auth/dispositivo?codigo=<codigo_usuario>`
 *     y empieza a sondear GET ?codigo_dispositivo=... cada `intervalo` segundos.
 *  3. La persona inicia sesión en la web (si hace falta) y confirma el código
 *     en esa página, que llama POST { accion: "aprobar", codigo }. El servidor
 *     exige sesión, liga el registro al usuario y lo marca "aprobado".
 *     { accion: "rechazar", codigo } lo marca "rechazado".
 *  4. El sondeo recibe { estado: "aprobado", token } una sola vez (token de
 *     dispositivo asociado a la cuenta, revocable desde /cuenta) y el registro
 *     se elimina. Si caduca devuelve "expirado".
 *  Límites: limitar intentos por IP y por código, y comparar en tiempo constante.
 */

const ALFABETO = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // sin caracteres ambiguos

function generarCodigoUsuario(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  const c = Array.from(bytes, (b) => ALFABETO[b % ALFABETO.length]).join("");
  return `${c.slice(0, 4)}-${c.slice(4)}`;
}

export async function POST(req: Request) {
  const cuerpo = (await req.json().catch(() => null)) as { accion?: string; codigo?: string } | null;
  const accion = cuerpo?.accion;

  if (accion === "iniciar") {
    // TODO(supabase): insertar el registro pendiente.
    return NextResponse.json({
      codigo_dispositivo: crypto.randomUUID(),
      codigo_usuario: generarCodigoUsuario(),
      url_verificacion: "/auth/dispositivo",
      expira_en: 600,
      intervalo: 5,
    });
  }

  if (accion === "aprobar" || accion === "rechazar") {
    const codigo = cuerpo?.codigo?.trim().toUpperCase() ?? "";
    if (!/^[A-Z0-9]{4}-?[A-Z0-9]{4}$/.test(codigo)) {
      return NextResponse.json({ error: "Código no válido." }, { status: 400 });
    }
    // TODO(supabase): exigir sesión y actualizar el estado del registro.
    return NextResponse.json({ ok: true, estado: accion === "aprobar" ? "aprobado" : "rechazado" });
  }

  return NextResponse.json({ error: "Acción desconocida." }, { status: 400 });
}

export async function GET(req: Request) {
  const codigoDispositivo = new URL(req.url).searchParams.get("codigo_dispositivo");
  if (!codigoDispositivo) {
    return NextResponse.json({ error: "Falta codigo_dispositivo." }, { status: 400 });
  }
  // TODO(supabase): leer el estado; si está aprobado devolver { estado, token } una vez.
  return NextResponse.json({ estado: "pendiente" });
}
