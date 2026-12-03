"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import RequiereSesion from "./RequiereSesion";
import Boton from "./Boton";
import { useIdioma } from "@/lib/i18n/cliente";

type Estado = "espera" | "aprobado" | "rechazado" | "error" | "expirado";

function Confirmar({ correo, token, inicial }: { correo: string; token: string; inicial: string }) {
  const id = useId();
  const { t } = useIdioma();
  const d = t.dispositivo;
  const [codigo, setCodigo] = useState(inicial.toUpperCase());
  const [estado, setEstado] = useState<Estado>("espera");
  const [ocupado, setOcupado] = useState(false);

  async function enviar(accion: "aprobar" | "rechazar") {
    setOcupado(true);
    try {
      const r = await fetch("/api/auth/dispositivo", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ accion, codigo }),
      });
      setEstado(
        r.ok ? (accion === "aprobar" ? "aprobado" : "rechazado") : r.status === 410 ? "expirado" : "error",
      );
    } catch {
      setEstado("error");
    }
    setOcupado(false);
  }

  if (estado === "aprobado" || estado === "rechazado") {
    return (
      <div className="max-w-xl panel p-8" role="status">
        <h2 className="t-tarjeta">{estado === "aprobado" ? d.vinculado : d.rechazada}</h2>
        <p className="mt-3 text-suave">
          {estado === "aprobado" ? d.vinculadoTexto : d.rechazadaTexto}
        </p>
        <Link href="/cuenta" className="enlace mt-6 inline-block">
          {d.irCuenta}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-xl panel p-8">
      <h2 className="t-tarjeta">{d.confirmaCodigo}</h2>
      <p className="mt-3 text-suave">
        {d.vasA} <strong className="font-medium text-tinta">{correo}</strong>. {d.vasB}
      </p>
      <label htmlFor={id} className="mt-6 block text-sm text-suave">
        {d.codigo}
      </label>
      <input
        id={id}
        value={codigo}
        onChange={(e) => setCodigo(e.target.value.toUpperCase())}
        placeholder="ABCD-1234"
        autoComplete="off"
        spellCheck={false}
        className="campo mt-2 h-14 text-center text-2xl font-medium tabular-nums tracking-widest"
      />
      <p role="alert" className="mt-3 min-h-6 text-sm text-error">
        {estado === "error" && d.errorCodigo}
        {estado === "expirado" && d.expirado}
      </p>
      <div className="mt-2 flex flex-wrap gap-3">
        <Boton variante="primario" onClick={() => enviar("aprobar")} disabled={ocupado || codigo.length < 8}>
          {d.confirmar}
        </Boton>
        <Boton variante="secundario" onClick={() => enviar("rechazar")} disabled={ocupado || codigo.length < 8}>
          {d.noFuiYo}
        </Boton>
      </div>
    </div>
  );
}

/** Debe renderizarse dentro de <Suspense> (usa useSearchParams). */
export default function DispositivoPanel() {
  const { t } = useIdioma();
  const codigo = useSearchParams().get("codigo") ?? "";
  const volverA = `/auth/dispositivo${codigo ? `?codigo=${encodeURIComponent(codigo)}` : ""}`;
  return (
    <RequiereSesion
      motivo={t.dispositivo.motivo}
      volverA={volverA}
    >
      {(sesion) => <Confirmar correo={sesion.correo} token={sesion.token} inicial={codigo} />}
    </RequiereSesion>
  );
}
