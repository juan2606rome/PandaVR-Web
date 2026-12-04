/** Fecha y hora en horario de Colombia (el servidor corre en UTC). */
export function fechaHora(v: string | number | Date, idioma: string) {
  return new Date(v).toLocaleString(idioma, { timeZone: "America/Bogota", dateStyle: "medium", timeStyle: "short" });
}
