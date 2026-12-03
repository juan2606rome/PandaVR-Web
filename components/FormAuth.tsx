"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { iniciarConCorreo, iniciarConGoogle, registrar } from "@/lib/auth";
import Boton from "./Boton";
import { useIdioma } from "@/lib/i18n/cliente";

const campo = "campo mt-2";

export default function FormAuth({ modo, siguiente = "/cuenta" }: { modo: "entrar" | "registro"; siguiente?: string }) {
  const id = useId();
  const router = useRouter();
  const { t } = useIdioma();
  const a = t.auth;
  // auth.ts lanza este texto fijo cuando no hay cuentas configuradas.
  const mensaje = (e: unknown) =>
    e instanceof Error && e.message.startsWith("Cuentas no disponibles") ? t.comun.cuentasNoDisponibles : a.errorGeneral;
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const esRegistro = modo === "registro";

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    const correo = String(datos.get("correo") ?? "").trim();
    const clave = String(datos.get("clave") ?? "");
    if (esRegistro && clave.length < 8) {
      setError(a.errorClave);
      return;
    }
    setError("");
    setOcupado(true);
    try {
      if (esRegistro && !(await registrar(correo, clave, siguiente))) {
        setAviso(a.confirmar);
        setOcupado(false);
        return;
      }
      if (!esRegistro) await iniciarConCorreo(correo, clave);
      router.push(siguiente);
    } catch (e) {
      setError(mensaje(e));
      setOcupado(false);
    }
  }

  async function conGoogle() {
    setError("");
    try {
      await iniciarConGoogle(siguiente);
    } catch (e) {
      setError(mensaje(e));
    }
  }

  return (
    <form onSubmit={enviar} className="panel max-w-md p-8">
      <div>
        <label htmlFor={`${id}-correo`} className="text-sm text-suave">
          {a.correo}
        </label>
        <input id={`${id}-correo`} name="correo" type="email" required autoComplete="email" className={campo} />
      </div>
      <div className="mt-5">
        <label htmlFor={`${id}-clave`} className="text-sm text-suave">
          {a.clave}
        </label>
        <input
          id={`${id}-clave`}
          name="clave"
          type="password"
          required
          minLength={esRegistro ? 8 : undefined}
          autoComplete={esRegistro ? "new-password" : "current-password"}
          className={campo}
        />
        {esRegistro && <p className="mt-2 text-sm text-suave">{a.minimo}</p>}
      </div>
      {esRegistro && (
        <label className="mt-5 flex items-start gap-3 text-sm">
          <input type="checkbox" name="terminos" required className="mt-1 size-4 accent-acento-fuerte" />
          <span>
            {a.acepto}{" "}
            <Link href="/terminos" className="enlace">
              {a.terminos}
            </Link>{" "}
            {a.y}{" "}
            <Link href="/privacidad" className="enlace">
              {a.politica}
            </Link>
            .
          </span>
        </label>
      )}
      <p role="alert" className="mt-4 min-h-6 text-sm text-error">
        {error}
      </p>
      {aviso && (
        <p role="status" className="text-sm">
          {aviso}
        </p>
      )}
      <Boton type="submit" variante="primario" className="mt-2 w-full" disabled={ocupado}>
        {esRegistro ? t.comun.crearCuenta : t.comun.iniciarSesion}
      </Boton>
      <Boton type="button" variante="secundario" className="mt-3 w-full" onClick={conGoogle}>
        {a.google}
      </Boton>
      <p className="mt-4">
        {esRegistro ? (
          <>
            {a.yaTienes}{" "}
            <Link href={`/iniciar-sesion?next=${encodeURIComponent(siguiente)}`} className="enlace">
              {a.entra}
            </Link>
          </>
        ) : (
          <>
            {a.noTienes}{" "}
            <Link href={`/registro?next=${encodeURIComponent(siguiente)}`} className="enlace">
              {a.registrate}
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
