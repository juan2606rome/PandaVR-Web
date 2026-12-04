import { NextResponse } from "next/server";
import { crearPase, verificarPase } from "@/lib/pase";
import { clienteAdmin, noConfigurado } from "@/lib/supabase-servidor";

export const dynamic = "force-dynamic";

/** Cambia un pase (vigente o caducado hace menos de un año) por uno nuevo de 30 días con el plan actual. 401 si no procede. */
export async function POST(req: Request) {
  const admin = clienteAdmin();
  if (!admin) return noConfigurado();
  const cuerpo = (await req.json().catch(() => null)) as { pase?: unknown } | null;
  const claims = typeof cuerpo?.pase === "string" ? verificarPase(cuerpo.pase, { permitirCaducado: true }) : null;
  const no = () => NextResponse.json({ error: "pase_invalido" }, { status: 401 });
  if (!claims) return no();

  const { data } = await admin
    .from("dispositivos")
    .update({ ultimo_uso: new Date().toISOString() })
    .eq("user_id", claims.sub)
    .eq("dispositivo_id", claims.did)
    .eq("revocado", false)
    .select("id");
  if (!data?.length) return no();
  return NextResponse.json({ pase: await crearPase(admin, claims.sub, claims.did) });
}
