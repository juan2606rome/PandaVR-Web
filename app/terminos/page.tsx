import type { Metadata } from "next";
import Link from "next/link";
import Legal from "@/components/Legal";
import { sitio } from "@/lib/datos";
import { obtenerIdioma } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await obtenerIdioma()).t.legal.terminos.titulo };
}

export default async function Terminos() {
  const { t } = await obtenerIdioma();
  const p = t.legal.terminos;
  return (
    <Legal titulo={p.titulo}>
      <p>{p.intro}</p>

      <h2>{p.servicioH}</h2>
      <p>{p.servicio}</p>

      <h2>{p.cuentaH}</h2>
      <p>{p.cuenta}</p>

      <h2>{p.licenciaH}</h2>
      <p>{p.licencia}</p>

      <h2>{p.usoH}</h2>
      <ul>
        {p.uso.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>

      <h2>{p.seguridadH}</h2>
      <p>{p.seguridad}</p>

      <h2>{p.garantiaH}</h2>
      <p>{p.garantia}</p>

      <h2>{p.accesoH}</h2>
      <p>
        {p.acceso} <Link href="/reembolsos">{p.accesoLink}</Link>.
      </p>

      <h2>{p.datosH}</h2>
      <p>
        {p.datosA} <Link href="/privacidad">{p.datosLink}</Link>.
      </p>

      <h2>{p.contactoH}</h2>
      <p>
        {p.contacto} <a href={`mailto:${sitio.correoSoporte}`}>{sitio.correoSoporte}</a>.
      </p>
    </Legal>
  );
}
