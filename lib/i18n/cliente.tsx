"use client";

import { createContext, useContext } from "react";
import type { Diccionario } from "./es";
import type { Idioma } from "./index";

type Valor = { idioma: Idioma; t: Diccionario };

const Contexto = createContext<Valor | null>(null);

export const ProveedorIdioma = ({ valor, children }: { valor: Valor; children: React.ReactNode }) => (
  <Contexto.Provider value={valor}>{children}</Contexto.Provider>
);

/** Idioma y diccionario para componentes de cliente. */
export function useIdioma(): Valor {
  const v = useContext(Contexto);
  if (!v) throw new Error("Falta ProveedorIdioma");
  return v;
}
