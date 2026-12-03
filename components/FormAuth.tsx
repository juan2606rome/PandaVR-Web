"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { iniciarConCorreo, iniciarConGoogle, registrar } from "@/lib/auth";
import Boton from "./Boton";

const campo =
  "mt-2 block h-12 w-full rounded-xl border border-borde-crema bg-white px-4 text-tinta-crema placeholder:text-tenue-crema/70";

function mensaje(e: unknown) {
  const m = e instanceof Error ? e.message : "";
  return m.startsWith("Cuentas no disponibles") ? m : "No pudimos completar la solicitud. Revisa tus datos e inténtalo de nuevo.";
}

export default function FormAuth({ modo, siguiente = "/cuenta" }: { modo: "entrar" | "registro"; siguiente?: string }) {
  const id = useId();
  const router = useRouter();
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
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }
    setError("");
    setOcupado(true);
    try {
      if (esRegistro && !(await registrar(correo, clave, siguiente))) {
        setAviso("Te enviamos un correo para confirmar tu cuenta. Ábrelo y vuelve aquí.");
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
    <form onSubmit={enviar} className="max-w-md rounded-3xl border border-borde-crema bg-papel p-8">
      <div>
        <label htmlFor={`${id}-correo`} className="font-medium">
          Correo electrónico
        </label>
        <input id={`${id}-correo`} name="correo" type="email" required autoComplete="email" className={campo} />
      </div>
      <div className="mt-5">
        <label htmlFor={`${id}-clave`} className="font-medium">
          Contraseña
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
        {esRegistro && <p className="mt-2 text-sm text-tenue-crema">Mínimo 8 caracteres.</p>}
      </div>
      {esRegistro && (
        <label className="mt-5 flex items-start gap-3 text-sm">
          <input type="checkbox" name="terminos" required className="mt-1 size-4 accent-cian-profundo" />
          <span>
            Acepto los{" "}
            <Link href="/terminos" className="text-cian-profundo underline underline-offset-2">
              términos de uso
            </Link>{" "}
            y la{" "}
            <Link href="/privacidad" className="text-cian-profundo underline underline-offset-2">
              política de privacidad
            </Link>
            .
          </span>
        </label>
      )}
      <p role="alert" className="mt-4 min-h-6 text-sm text-[#a52a24]">
        {error}
      </p>
      {aviso && (
        <p role="status" className="text-sm">
          {aviso}
        </p>
      )}
      <Boton type="submit" variante="oscuro" className="mt-2 w-full" disabled={ocupado}>
        {esRegistro ? "Crear cuenta" : "Iniciar sesión"}
      </Boton>
      <Boton type="button" variante="contorno" className="mt-3 w-full" onClick={conGoogle}>
        Continuar con Google
      </Boton>
      <p className="mt-4">
        {esRegistro ? (
          <>
            ¿Ya tienes cuenta?{" "}
            <Link href={`/iniciar-sesion?next=${encodeURIComponent(siguiente)}`} className="text-cian-profundo underline underline-offset-2">
              Inicia sesión
            </Link>
          </>
        ) : (
          <>
            ¿Aún no tienes cuenta?{" "}
            <Link href={`/registro?next=${encodeURIComponent(siguiente)}`} className="text-cian-profundo underline underline-offset-2">
              Regístrate
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
