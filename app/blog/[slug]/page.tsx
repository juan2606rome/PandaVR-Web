import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerEntrada, slugsBlog } from "@/lib/blog";
import { fechaLarga } from "@/lib/fecha";
import { obtenerIdioma } from "@/lib/i18n";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return slugsBlog().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma } = await obtenerIdioma();
  const e = await obtenerEntrada((await params).slug, idioma);
  return e ? { title: e.titulo, description: e.resumen } : {};
}

export default async function Entrada({ params }: Props) {
  const { idioma, t } = await obtenerIdioma();
  const e = await obtenerEntrada((await params).slug, idioma);
  if (!e) notFound();
  return (
    <article className="pb-24 pt-32 md:pt-40">
      <div className="mx-auto max-w-2xl px-6 md:px-8">
        <Link href="/blog" className="enlace text-sm">
          {t.blog.volver}
        </Link>
        <time dateTime={e.fecha} className="mt-8 block text-sm text-tenue">
          {fechaLarga(e.fecha, idioma)}
        </time>
        <h1 className="t-pagina mt-2">{e.titulo}</h1>
        <div className="prosa mt-8" dangerouslySetInnerHTML={{ __html: e.html }} />
      </div>
    </article>
  );
}
