"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Almacén local mínimo (localStorage) con suscripción, solo para los STUBS de
 * esta fase. Cuando exista Supabase, la sesión y los ajustes vienen del servidor.
 * El valor es `undefined` en el servidor / antes de hidratar, `null` si no hay dato.
 */
const EVENTO = "pandavr:almacen";

export function useAlmacen(clave: string): [string | null | undefined, (v: string | null) => void] {
  const suscribir = useCallback((cb: () => void) => {
    window.addEventListener(EVENTO, cb);
    window.addEventListener("storage", cb);
    return () => {
      window.removeEventListener(EVENTO, cb);
      window.removeEventListener("storage", cb);
    };
  }, []);
  const valor = useSyncExternalStore<string | null | undefined>(
    suscribir,
    () => window.localStorage.getItem(clave),
    () => undefined,
  );
  const poner = useCallback(
    (v: string | null) => {
      if (v === null) window.localStorage.removeItem(clave);
      else window.localStorage.setItem(clave, v);
      window.dispatchEvent(new Event(EVENTO));
    },
    [clave],
  );
  return [valor, poner];
}
