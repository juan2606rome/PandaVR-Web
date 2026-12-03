import Revelar from "./Revelar";

/** Cabecera de las páginas interiores: título y descripción sobre el fondo. */
export default function EncabezadoPagina({ titulo, descripcion }: { titulo: string; descripcion?: string }) {
  return (
    <section className="pb-12 pt-32 md:pt-40">
      <Revelar className="mx-auto max-w-6xl px-6 md:px-8">
        <h1 className="t-pagina max-w-3xl">{titulo}</h1>
        {descripcion && <p className="mt-4 max-w-xl text-lg text-suave">{descripcion}</p>}
      </Revelar>
    </section>
  );
}
