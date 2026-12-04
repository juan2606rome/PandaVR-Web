export type Aviso = { texto: string; tipo: "ok" | "error" };

export const CLAVE_AVISO = "pandavr-aviso";
export const EVENTO_AVISO = "pandavr-aviso";

/** Muestra un aviso breve. Se guarda en sessionStorage para que sobreviva a una navegación inmediata. */
export function mostrarAviso(texto: string, tipo: Aviso["tipo"] = "ok") {
  try {
    sessionStorage.setItem(CLAVE_AVISO, JSON.stringify({ texto, tipo } satisfies Aviso));
  } catch {}
  window.dispatchEvent(new Event(EVENTO_AVISO));
}
