import { cache } from "react";
import { cookies, headers } from "next/headers";
import { clienteServidor } from "../supabase-servidor";
import { es, type Diccionario } from "./es";
import { en } from "./en";

export type Idioma = "es" | "en";
export const diccionarios: Record<Idioma, Diccionario> = { es, en };

/**
 * Idioma de la petición (solo servidor): cookie `idioma`; si no hay, el de la
 * cuenta (`user_metadata.idioma`); si no, `Accept-Language`. Una vez por petición.
 */
export const obtenerIdioma = cache(async (): Promise<{ idioma: Idioma; t: Diccionario }> => {
  const guardado = (await cookies()).get("idioma")?.value;
  let idioma: Idioma | undefined = guardado === "es" || guardado === "en" ? guardado : undefined;
  if (!idioma) {
    const meta = (await (await clienteServidor())?.auth.getUser())?.data.user?.user_metadata?.idioma;
    idioma = meta === "es" || meta === "en" ? meta : undefined;
  }
  idioma ??= (await headers()).get("accept-language")?.trim().toLowerCase().startsWith("en") ? "en" : "es";
  return { idioma, t: diccionarios[idioma] };
});
