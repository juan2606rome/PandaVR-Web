"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import RequiereSesion from "./RequiereSesion";
import Boton from "./Boton";

type Estado = "espera" | "aprobado" | "rechazado" | "error" | "expirado";

function Confirmar({ correo, token, inicial }: { correo: string; token: string; inicial: string }) {
  const id = useId();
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
      <div className="max-w-xl rounded-3xl border border-borde-crema bg-papel p-8" role="status">
        <h2 className="text-2xl font-semibold">{estado === "aprobado" ? "Dispositivo vinculado" : "Solicitud rechazada"}</h2>
        <p className="mt-3 text-tenue-crema">
          {estado === "aprobado"
            ? "Ya puedes volver a la app de PandaVR. Se iniciará sesión sola en unos segundos."
            : "No se vinculó ningún dispositivo. Puedes cerrar esta pestaña."}
        </p>
        <Link href="/cuenta" className="mt-6 inline-block text-cian-profundo underline underline-offset-2">
          Ir a mi cuenta
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-xl rounded-3xl border border-borde-crema bg-papel p-8">
      <h2 className="text-2xl font-semibold">Confirma el código de tu app</h2>
      <p className="mt-3 text-tenue-crema">
        Vas a vincular la app de PandaVR con la cuenta <strong className="font-medium text-tinta-crema">{correo}</strong>. Confirma solo si el código coincide con el que ves en la app.
      </p>
      <label htmlFor={id} className="mt-6 block font-medium">
        Código
      </label>
      <input
        id={id}
        value={codigo}
        onChange={(e) => setCodigo(e.target.value.toUpperCase())}
        placeholder="ABCD-1234"
        autoComplete="off"
        spellCheck={false}
        className="mt-2 block h-14 w-full rounded-xl border border-borde-crema bg-white px-4 text-center font-display text-2xl tracking-widest text-tinta-crema"
      />
      <p role="alert" className="mt-3 min-h-6 text-sm text-[#a52a24]">
        {estado === "error" && "Código no válido o no se pudo confirmar."}
        {estado === "expirado" && "El código expiró o ya se usó. Genera uno nuevo en la app."}
      </p>
      <div className="mt-2 flex flex-wrap gap-3">
        <Boton variante="oscuro" onClick={() => enviar("aprobar")} disabled={ocupado || codigo.length < 8}>
          Confirmar
        </Boton>
        <Boton variante="contorno" onClick={() => enviar("rechazar")} disabled={ocupado || codigo.length < 8}>
          No fui yo
        </Boton>
      </div>
    </div>
  );
}

/** Debe renderizarse dentro de <Suspense> (usa useSearchParams). */
export default function DispositivoPanel() {
  const codigo = useSearchParams().get("codigo") ?? "";
  const volverA = `/auth/dispositivo${codigo ? `?codigo=${encodeURIComponent(codigo)}` : ""}`;
  return (
    <RequiereSesion
      motivo="Inicia sesión en el navegador para vincular tu app de escritorio o de celular."
      volverA={volverA}
    >
      {(sesion) => <Confirmar correo={sesion.correo} token={sesion.token} inicial={codigo} />}
    </RequiereSesion>
  );
}
