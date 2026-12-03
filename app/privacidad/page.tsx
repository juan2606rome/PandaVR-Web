import type { Metadata } from "next";
import Link from "next/link";
import Legal from "@/components/Legal";
import { sitio } from "@/lib/datos";
import { obtenerIdioma } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await obtenerIdioma()).t.legal.privacidad.titulo };
}

export default async function Privacidad() {
  const { t } = await obtenerIdioma();
  const p = t.legal.privacidad;
  return (
    <Legal titulo={p.titulo}>
      <p>{p.intro}</p>

      <h2>{p.cuentaH}</h2>
      <p>{p.cuenta}</p>

      <h2 id="telemetria">{p.telemetriaH}</h2>
      <p>
        {p.telemetriaA} <strong>{p.telemetriaB}</strong> {p.telemetriaC}{" "}
        <Link href="/cuenta">{t.comun.miCuenta}</Link>.
      </p>
      <p>{p.queSeRecoge}</p>
      <ul>
        {p.recoge.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <p>{p.queNoSeRecoge}</p>
      <ul>
        {p.noRecoge.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <p>{p.desactivar}</p>

      <h2>{p.pagosH}</h2>
      <p>{p.pagos}</p>

      <h2 id="borrado">{p.borradoH}</h2>
      <p>
        {p.borradoA} <a href={`mailto:${sitio.correoSoporte}`}>{sitio.correoSoporte}</a> {p.borradoB}
      </p>

      <h2>{p.cambiosH}</h2>
      <p>{p.cambios}</p>
    </Legal>
  );
}
