/**
 * Datos del sitio que no dependen del idioma: nombre, correo, precios, tipos y
 * enlaces de descarga. Todo el texto visible (planes, pasos, FAQ, etc.) vive en
 * `lib/i18n/es.ts` y `lib/i18n/en.ts`. Los valores marcados PLACEHOLDER están por confirmar.
 */

export const sitio = {
  nombre: "PandaVR",
  // PLACEHOLDER: reemplazar por el correo real de soporte/privacidad.
  correoSoporte: "soporte@pandavr.example",
};

export type Plan = {
  id: "gratis" | "premium";
  nombre: string;
  precio: number; // en USD; 0 = gratis
  tipoPago: string;
  resumen: string;
  incluye: string[];
  destacado?: boolean;
};

/** Tabla comparativa Gratis vs Premium. true = incluido, false = no incluido, texto = detalle. */
export type Fila = { fila: string; gratis: boolean | string; premium: boolean | string };

/** Premium: pago único. COP en centavos para Wompi; USD como texto para PayPal. */
export const PRECIO_COP_CENTAVOS = 1200000;
export const PRECIO_USD = "3.00";

/** Enlaces de descarga: último lanzamiento del repositorio público de releases. */
export const descargas = {
  windows: { url: "https://github.com/juan2606rome/PandaVR/releases/latest/download/PandaVR-Setup.exe" },
  android: { url: "https://github.com/juan2606rome/PandaVR/releases/latest/download/PandaVR.apk" },
};
