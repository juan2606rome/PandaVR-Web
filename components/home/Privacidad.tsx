import Link from "next/link";
import Revelar from "../Revelar";
import { obtenerIdioma } from "@/lib/i18n";

export default async function Privacidad() {
  const { t } = await obtenerIdioma();
  const f = t.privacidadHome;
  return (
    <section id="privacidad" className="scroll-mt-24 py-8 md:py-10">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <Revelar desde="escala" className="panel grid gap-6 p-8 md:grid-cols-[1fr_1.4fr] md:gap-16 md:p-12">
          <h2 className="t-seccion">{f.titulo}</h2>
          <div>
            <p className="text-lg text-suave">{f.texto}</p>
            <p className="mt-6">
              <Link href="/privacidad#telemetria" className="enlace">
                {f.enlace}
              </Link>
            </p>
          </div>
        </Revelar>
      </div>
    </section>
  );
}
