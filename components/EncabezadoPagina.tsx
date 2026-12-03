import Ola from "./Ola";
import Revelar from "./Revelar";

/** Cabecera oscura de las páginas interiores, con ola hacia la sección crema. */
export default function EncabezadoPagina({
  titulo,
  descripcion,
  ola = true,
}: {
  titulo: string;
  descripcion?: string;
  ola?: boolean;
}) {
  return (
    <>
      <section className="bg-noche-900 pb-12 pt-36 md:pt-44">
        <Revelar className="mx-auto max-w-6xl px-6">
          <h1 className="max-w-3xl text-4xl font-semibold md:text-6xl">{titulo}</h1>
          {descripcion && <p className="mt-5 max-w-2xl text-lg text-tenue">{descripcion}</p>}
        </Revelar>
      </section>
      {ola && <Ola fondo="bg-noche-900" relleno="fill-crema" />}
    </>
  );
}
