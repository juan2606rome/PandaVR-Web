import type { Metadata } from "next";
import Link from "next/link";
import Legal from "@/components/Legal";
import { obtenerIdioma } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await obtenerIdioma()).t.legal.reembolsos.titulo };
}

export default async function Reembolsos() {
  const { t } = await obtenerIdioma();
  const p = t.legal.reembolsos;
  return (
    <Legal titulo={p.titulo} actualizacion={p.actualizacion}>
      <p>{p.intro}</p>

      <h2>{p.plazoH}</h2>
      <p>{p.plazo}</p>

      <h2>{p.unoH}</h2>
      <p>{p.uno}</p>

      <h2>{p.comoH}</h2>
      <p>
        {p.comoA} <Link href="/soporte">{p.comoLink}</Link> {p.comoB}
      </p>

      <h2>{p.despuesH}</h2>
      <ul>
        {p.despues.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>

      <h2>{p.accesoH}</h2>
      <p>{p.acceso}</p>

      <h2>{p.derechosH}</h2>
      <p>{p.derechos}</p>
    </Legal>
  );
}
