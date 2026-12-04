import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import type { Idioma } from "@/lib/i18n";

const carpeta = path.join(process.cwd(), "content", "blog");
const patron = /^([a-z0-9-]+)\.(es|en)\.md$/;

// El HTML crudo dentro del Markdown se escapa (se muestra como texto).
const marked = new Marked({
  renderer: { html: ({ text }) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") },
});

export type Entrada = { slug: string; titulo: string; fecha: string; resumen: string; portada?: string };

/** Slugs de las entradas publicadas (archivos `<slug>.<es|en>.md`). */
export function slugsBlog(): string[] {
  const todos = fs.readdirSync(carpeta).flatMap((f) => patron.exec(f)?.[1] ?? []);
  return [...new Set(todos)];
}

/** Lee una entrada en el idioma pedido; si no existe usa la otra versión. */
function leer(slug: string, idioma: Idioma) {
  const otro = idioma === "es" ? "en" : "es";
  for (const i of [idioma, otro]) {
    const archivo = path.join(carpeta, `${slug}.${i}.md`);
    if (!fs.existsSync(archivo)) continue;
    const { data, content } = matter(fs.readFileSync(archivo, "utf8"));
    const fecha = data.fecha instanceof Date ? data.fecha.toISOString().slice(0, 10) : String(data.fecha ?? "");
    const entrada: Entrada = {
      slug,
      titulo: String(data.titulo ?? slug),
      fecha,
      resumen: String(data.resumen ?? ""),
      portada: data.portada ? String(data.portada) : undefined,
    };
    return { entrada, content };
  }
  return null;
}

export function listarEntradas(idioma: Idioma): Entrada[] {
  return slugsBlog()
    .flatMap((s) => leer(s, idioma)?.entrada ?? [])
    .sort((a, b) => b.fecha.localeCompare(a.fecha));
}

export async function obtenerEntrada(slug: string, idioma: Idioma) {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const r = leer(slug, idioma);
  return r && { ...r.entrada, html: await marked.parse(r.content) };
}
