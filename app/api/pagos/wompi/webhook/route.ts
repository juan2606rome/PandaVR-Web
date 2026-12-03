import { NextResponse } from "next/server";
import { iguales, marcarPremium, sha256hex } from "@/lib/pagos";
import { clienteAdmin, noConfigurado } from "@/lib/supabase-servidor";

export const dynamic = "force-dynamic";

type Evento = {
  event?: string;
  data?: Record<string, unknown>;
  timestamp?: number;
  signature?: { properties?: string[]; checksum?: string };
};

const ruta = (obj: unknown, camino: string) =>
  camino.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], obj);

export async function POST(req: Request) {
  const admin = clienteAdmin();
  const secreto = process.env.WOMPI_EVENTS_SECRET;
  if (!admin || !secreto) return noConfigurado("Pagos no disponibles todavía");
  const ev = (await req.json().catch(() => null)) as Evento | null;
  const props = ev?.signature?.properties;
  const checksum = ev?.signature?.checksum;
  if (!ev || !Array.isArray(props) || typeof checksum !== "string") return new Response(null, { status: 401 });

  const valores = props.map((p) => String(ruta(ev.data, p) ?? "")).join("");
  if (!iguales(sha256hex(`${valores}${ev.timestamp}${secreto}`), checksum.toLowerCase())) {
    return new Response(null, { status: 401 });
  }

  const t = ev.data?.transaction as
    | { id?: string; status?: string; reference?: string; amount_in_cents?: number; currency?: string }
    | undefined;
  if (ev.event === "transaction.updated" && t?.status === "APPROVED" && t.reference) {
    await marcarPremium(admin, "wompi", t.reference, String(t.id ?? ""), Number(t.amount_in_cents), String(t.currency));
  }
  return NextResponse.json({ ok: true });
}
