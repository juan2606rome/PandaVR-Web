"use client";

import { useMemo } from "react";
import { useAlmacen } from "./almacen";

/**
 * STUB de autenticación. No hay servidor: la "sesión" es un objeto en
 * localStorage para poder navegar el sitio. NO es seguro ni real.
 *
 * Más adelante: Supabase Auth (correo + contraseña / OAuth) con cookies de
 * sesión vía @supabase/ssr. Se conserva esta interfaz para no tocar las páginas.
 */
export type Sesion = { correo: string };

export type Dispositivo = {
  id: string;
  nombre: string;
  tipo: "pc" | "celular";
  ultimaConexion: string; // ISO 8601
};

export interface ProveedorAuth {
  iniciarSesion(correo: string, clave: string): Promise<Sesion>;
  registrar(correo: string, clave: string): Promise<Sesion>;
  cerrarSesion(): Promise<void>;
  listarDispositivos(): Promise<Dispositivo[]>;
}

const CLAVE = "pandavr.sesion.demo";

/** Hook de sesión. `cargando` es true hasta hidratar; `sesion` es null sin sesión. */
export function useSesion() {
  const [crudo, poner] = useAlmacen(CLAVE);
  const sesion = useMemo<Sesion | null>(() => {
    if (!crudo) return null;
    try {
      return JSON.parse(crudo) as Sesion;
    } catch {
      return null;
    }
  }, [crudo]);

  const entrar = async (correo: string, _clave: string): Promise<Sesion> => {
    // TODO(supabase): supabase.auth.signInWithPassword({ email, password })
    void _clave;
    const s = { correo };
    poner(JSON.stringify(s));
    return s;
  };
  const registrar = entrar; // TODO(supabase): supabase.auth.signUp(...)
  const salir = async () => {
    // TODO(supabase): supabase.auth.signOut()
    poner(null);
  };

  return { cargando: crudo === undefined, sesion, entrar, registrar, salir };
}

/** TODO(supabase): select de la tabla `dispositivos` filtrada por usuario. */
export function listarDispositivos(): Dispositivo[] {
  return [];
}
