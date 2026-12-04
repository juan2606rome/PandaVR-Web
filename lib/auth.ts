"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import type { Session } from "@supabase/supabase-js";
import { clienteNavegador } from "./supabase";

export type Sesion = { id: string; correo: string; token: string };

const SIN_CUENTAS = "Cuentas no disponibles todavía";

function cliente() {
  const c = clienteNavegador();
  if (!c) throw new Error(SIN_CUENTAS);
  return c;
}

/** Destino interno tras entrar; evita redirecciones abiertas. */
function destino(siguiente: string) {
  return siguiente.startsWith("/") && !siguiente.startsWith("//") ? siguiente : "/cuenta";
}

export async function iniciarConGoogle(siguiente = "/cuenta") {
  const { error } = await cliente().auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(destino(siguiente))}` },
  });
  if (error) throw error;
}

export async function iniciarConCorreo(email: string, password: string) {
  const { error } = await cliente().auth.signInWithPassword({ email, password });
  if (error) throw error;
}

/** Devuelve true si ya hay sesión; false si hay que confirmar el correo. */
export async function registrar(email: string, password: string, siguiente = "/cuenta"): Promise<boolean> {
  const { data, error } = await cliente().auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(destino(siguiente))}` },
  });
  if (error) throw error;
  return Boolean(data.session);
}

/** Confirma el correo con el código de 8 dígitos; deja la sesión iniciada. */
export async function verificarCodigo(email: string, token: string): Promise<void> {
  const { error } = await cliente().auth.verifyOtp({ email, token, type: "email" });
  if (error) throw error;
}

export async function reenviarCodigo(email: string, siguiente = "/cuenta"): Promise<void> {
  const { error } = await cliente().auth.resend({
    type: "signup",
    email,
    options: { emailRedirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(destino(siguiente))}` },
  });
  if (error) throw error;
}

/** Envía el correo de recuperación. El enlace lleva a /restablecer?token_hash=…; la sesión solo se crea al enviar la clave nueva. */
export async function recuperar(email: string) {
  const { error } = await cliente().auth.resetPasswordForEmail(email, {
    redirectTo: `${location.origin}/restablecer`,
  });
  if (error) throw error;
}

/** Canjea el token del correo y fija la clave nueva. Lanza "enlace" si el token venció o ya se usó. */
export async function restablecerClave(tokenHash: string, password: string) {
  const c = cliente();
  const { error: e1 } = await c.auth.verifyOtp({ token_hash: tokenHash, type: "recovery" });
  if (e1) throw new Error("enlace");
  const { error } = await c.auth.updateUser({ password });
  if (error) {
    await c.auth.signOut().catch(() => {});
    throw error;
  }
}

export async function cambiarClave(password: string) {
  const { error } = await cliente().auth.updateUser({ password });
  if (error) throw error;
}

export async function cerrarSesion() {
  await cliente().auth.signOut();
}

// Almacén de sesión compartido: una sola suscripción a Supabase para toda la página.
let actual: Sesion | null | undefined; // undefined = sin hidratar
const oyentes = new Set<() => void>();
let iniciado = false;

function poner(s: Session | null) {
  const nueva = s?.user ? { id: s.user.id, correo: s.user.email ?? "", token: s.access_token } : null;
  if (actual && nueva && actual.id === nueva.id && actual.token === nueva.token) return;
  actual = nueva;
  oyentes.forEach((f) => f());
}

function suscribir(cb: () => void) {
  oyentes.add(cb);
  if (!iniciado) {
    iniciado = true;
    const c = clienteNavegador();
    if (!c) poner(null);
    else {
      c.auth.getSession().then(({ data }) => poner(data.session));
      c.auth.onAuthStateChange((_e, s) => poner(s));
    }
  }
  return () => void oyentes.delete(cb);
}

/** `cargando` es true hasta conocer la sesión; `sesion` es null sin sesión. */
export function useSesion() {
  const sesion = useSyncExternalStore(suscribir, () => actual, () => undefined);
  return { cargando: sesion === undefined, sesion: sesion ?? null };
}

/** Plan del usuario (tabla `licencias`, legible por RLS). `recargar` vuelve a leerlo. */
export function usePlan(userId?: string) {
  const [plan, setPlan] = useState<"gratis" | "premium">("gratis");
  const [version, setVersion] = useState(0);
  useEffect(() => {
    const c = clienteNavegador();
    if (!c || !userId) return;
    let vigente = true;
    c.from("licencias")
      .select("plan")
      .eq("user_id", userId)
      .maybeSingle()
      .then(({ data }) => vigente && setPlan(data?.plan === "premium" ? "premium" : "gratis"));
    return () => {
      vigente = false;
    };
  }, [userId, version]);
  const recargar = useCallback(() => setVersion((v) => v + 1), []);
  return { plan, recargar };
}
