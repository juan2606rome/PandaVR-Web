"use client";

import { MotionConfig } from "motion/react";
import { ProveedorIdioma } from "@/lib/i18n/cliente";
import type { Idioma } from "@/lib/i18n";
import type { Diccionario } from "@/lib/i18n/es";

/** Respeta prefers-reduced-motion en todas las animaciones de `motion`. */
export default function Proveedores({ valor, children }: { valor: { idioma: Idioma; t: Diccionario }; children: React.ReactNode }) {
  return (
    <ProveedorIdioma valor={valor}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ProveedorIdioma>
  );
}
