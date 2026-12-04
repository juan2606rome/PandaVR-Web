/** Fecha y hora en horario de Colombia (el servidor corre en UTC). */
export function fechaHora(v: string | number | Date, idioma: string) {
  return new Date(v).toLocaleString(idioma, { timeZone: "America/Bogota", dateStyle: "medium", timeStyle: "short" });
}

/** Fecha YYYY-MM-DD en formato largo del idioma. */
export function fechaLarga(f: string, idioma: string) {
  return new Date(`${f}T12:00:00Z`).toLocaleDateString(idioma, { timeZone: "UTC", dateStyle: "long" });
}
