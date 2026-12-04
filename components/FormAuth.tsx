"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { iniciarConCorreo, iniciarConGoogle, registrar, reenviarCodigo, verificarCodigo } from "@/lib/auth";
import { clienteNavegador } from "@/lib/supabase";
import { mostrarAviso } from "@/lib/aviso";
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
  // Correo pendiente de verificar (null = formulario normal) y segundos para poder reenviar.
  const [verificando, setVerificando] = useState<string | null>(null);
  const [codigo, setCodigo] = useState("");
  const [espera, setEspera] = useState(0);

  useEffect(() => {
    if (espera <= 0) return;
    const id = setTimeout(() => setEspera((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [espera]);

  // Confirmación (código aquí o enlace en otra pestaña): se avisa y se navega una sola vez.
  const listo = useRef(false);
  const confirmada = useCallback(() => {
    if (listo.current) return;
    listo.current = true;
    mostrarAviso(t.aviso.confirmada);
    router.push(siguiente);
    router.refresh();
  }, [router, siguiente, t.aviso.confirmada]);

  // Si el enlace se abre en otra pestaña, esta se entera al aparecer la sesión.
  useEffect(() => {
    const c = clienteNavegador();
    if (!verificando || !c) return;
    const comprobar = () => void c.auth.getSession().then(({ data }) => data.session && confirmada());
    const visible = () => document.visibilityState === "visible" && comprobar();
    const intervalo = setInterval(comprobar, 3000);
    document.addEventListener("visibilitychange", visible);
    window.addEventListener("focus", comprobar);
    const { data } = c.auth.onAuthStateChange((_e, s) => s && confirmada());
    return () => {
      clearInterval(intervalo);
      document.removeEventListener("visibilitychange", visible);
      window.removeEventListener("focus", comprobar);
      data.subscription.unsubscribe();
    };
  }, [verificando, confirmada]);

  const esLimite = (e: unknown) => {
    const x = e as { code?: string; status?: number };
    return x?.code === "over_email_send_rate_limit" || x?.status === 429;
  };

  async function verificar(e: React.FormEvent) {
    e.preventDefault();
    if (!verificando || codigo.length !== 8) return;
    setError("");
    setOcupado(true);
    try {
      await verificarCodigo(verificando, codigo);
      confirmada();
    } catch (err) {
      setError(esLimite(err) ? a.limiteEnvios : err instanceof Error && err.message.startsWith("Cuentas no disponibles") ? t.comun.cuentasNoDisponibles : a.codigoError);
      setOcupado(false);
    }
  }

  async function reenviar() {
    if (!verificando) return;
    setError("");
    setAviso("");
    setOcupado(true);
    try {
      await reenviarCodigo(verificando, siguiente);
      setAviso(a.reenviado);
      setEspera(60);
    } catch (err) {
      setError(esLimite(err) ? a.limiteEnvios : mensaje(err));
    }
    setOcupado(false);
  }

  function volver() {
    setVerificando(null);
    setCodigo("");
    setError("");
    setAviso("");
    setEspera(0);
  }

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
        setVerificando(correo);
        setEspera(60);
        setOcupado(false);
        return;
      }
      if (!esRegistro) await iniciarConCorreo(correo, clave);
      router.push(siguiente);
    } catch (e) {
      if (!esRegistro && (e as { code?: string })?.code === "email_not_confirmed") {
        // El correo se reenvía de forma automática; si falla, el usuario puede pedirlo desde la pantalla de verificación.
        await reenviarCodigo(correo, siguiente).catch(() => {});
        setVerificando(correo);
        setEspera(60);
      } else setError(mensaje(e));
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

  if (verificando) {
    return (
      <form onSubmit={verificar} className="panel max-w-md p-8">
        <p>
          {a.verificarTexto
            .replace("{correo}", verificando)
            .split("**")
            .map((s, i) => (i % 2 ? <strong key={i}>{s}</strong> : s))}
        </p>
        <label htmlFor={`${id}-codigo`} className="mt-5 block text-sm text-suave">
          {a.codigo}
        </label>
        <input
          id={`${id}-codigo`}
          value={codigo}
          onChange={(e) => setCodigo(e.target.value.replace(/\D/g, "").slice(0, 8))}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={8}
          pattern="[0-9]{8}"
          required
          className={`${campo} tracking-widest tabular-nums`}
        />
        <p role="alert" className="mt-4 min-h-6 text-sm text-error">
          {error}
        </p>
        {aviso && (
          <p role="status" className="text-sm">
            {aviso}
          </p>
        )}
        <Boton type="submit" variante="primario" className="mt-2 w-full" disabled={ocupado || codigo.length !== 8}>
          {a.verificar}
        </Boton>
        <Boton type="button" variante="secundario" className="mt-3 w-full" disabled={ocupado || espera > 0} onClick={reenviar}>
          {espera > 0 ? a.reenviarEn.replace("{s}", String(espera)) : a.reenviar}
        </Boton>
        <button type="button" onClick={volver} className="enlace mt-4 inline-block">
          {a.cambiarCorreo}
        </button>
      </form>
    );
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
        {esRegistro ? (
          <p className="mt-2 text-sm text-suave">{a.minimo}</p>
        ) : (
          <Link href="/recuperar" className="enlace mt-2 inline-block text-sm">
            {a.olvidaste}
          </Link>
        )}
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
        <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
        </svg>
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
