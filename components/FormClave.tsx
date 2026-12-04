"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cambiarClave, recuperar, restablecerClave, useSesion } from "@/lib/auth";
import { mostrarAviso } from "@/lib/aviso";
import { useIdioma } from "@/lib/i18n/cliente";
import Boton from "./Boton";

/** `recuperar`: pide el enlace por correo. `restablecer`: clave nueva; con `tokenHash` (del correo) se canjea al enviar, sin él exige sesión. */
export default function FormClave({ modo, tokenHash }: { modo: "recuperar" | "restablecer"; tokenHash?: string }) {
  const id = useId();
  const router = useRouter();
  const { t } = useIdioma();
  const { cargando, sesion } = useSesion();
  const [error, setError] = useState("");
  const [enviado, setEnviado] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const [vencido, setVencido] = useState(false);
  const r = t.restablecer;

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    setError("");
    if (modo === "recuperar") {
      setOcupado(true);
      try {
        await recuperar(String(datos.get("correo") ?? "").trim());
      } catch (err) {
        // Cualquier otro error se oculta: la respuesta no debe revelar si la cuenta existe.
        if (err instanceof Error && err.message.startsWith("Cuentas no disponibles")) {
          setError(t.comun.cuentasNoDisponibles);
          setOcupado(false);
          return;
        }
      }
      setEnviado(true);
      setOcupado(false);
      return;
    }
    const clave = String(datos.get("clave") ?? "");
    if (clave.length < 8) return setError(t.auth.errorClave);
    if (clave !== datos.get("repite")) return setError(r.noCoinciden);
    setOcupado(true);
    try {
      if (tokenHash) await restablecerClave(tokenHash, clave);
      else await cambiarClave(clave);
      mostrarAviso(t.aviso.clave);
      router.push("/cuenta");
      router.refresh();
    } catch (err) {
      if (err instanceof Error && err.message === "enlace") setVencido(true);
      else setError(t.auth.errorGeneral);
      setOcupado(false);
    }
  }

  if (modo === "restablecer" && (vencido || (!tokenHash && !cargando && !sesion))) {
    return (
      <div className="max-w-md panel p-8">
        <p role="alert" className="text-error">{r.expirado}</p>
        <Link href="/recuperar" className="enlace mt-4 inline-block">{r.pedirOtro}</Link>
      </div>
    );
  }
  if (enviado) {
    return (
      <div className="max-w-md panel p-8">
        <p role="status">{t.recuperar.enviado}</p>
        <Link href="/iniciar-sesion" className="enlace mt-4 inline-block">{t.recuperar.volver}</Link>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="panel max-w-md p-8">
      {modo === "recuperar" ? (
        <div>
          <label htmlFor={`${id}-correo`} className="text-sm text-suave">{t.auth.correo}</label>
          <input id={`${id}-correo`} name="correo" type="email" required autoComplete="email" className="campo mt-2" />
        </div>
      ) : (
        <>
          <div>
            <label htmlFor={`${id}-clave`} className="text-sm text-suave">{r.nueva}</label>
            <input id={`${id}-clave`} name="clave" type="password" required minLength={8} autoComplete="new-password" className="campo mt-2" />
            <p className="mt-2 text-sm text-suave">{t.auth.minimo}</p>
          </div>
          <div className="mt-5">
            <label htmlFor={`${id}-repite`} className="text-sm text-suave">{r.confirmar}</label>
            <input id={`${id}-repite`} name="repite" type="password" required minLength={8} autoComplete="new-password" className="campo mt-2" />
          </div>
        </>
      )}
      <p role="alert" className="mt-4 min-h-6 text-sm text-error">{error}</p>
      <Boton type="submit" className="mt-2 w-full" disabled={ocupado || (modo === "restablecer" && !tokenHash && cargando)}>
        {modo === "recuperar" ? t.recuperar.boton : r.boton}
      </Boton>
    </form>
  );
}
