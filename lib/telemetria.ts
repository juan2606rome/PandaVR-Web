"use client";

import { useAlmacen } from "./almacen";

const CLAVE = "pandavr.telemetria";

/**
 * Preferencia de telemetría. Activada por defecto: solo "0" la desactiva.
 * STUB en localStorage; con Supabase se guarda en el perfil del usuario y las
 * apps de escritorio y celular la leen de la cuenta.
 */
export function useTelemetria() {
  const [crudo, poner] = useAlmacen(CLAVE);
  return {
    cargando: crudo === undefined,
    activa: crudo !== "0",
    cambiar: (valor: boolean) => poner(valor ? "1" : "0"),
  };
}
