import Link from "next/link";
import Revelar from "../Revelar";
import { funciones as f } from "@/lib/datos";

export default function Privacidad() {
  return (
    <section id="privacidad" className="scroll-mt-24 py-8 md:py-10">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <Revelar className="panel grid gap-6 p-8 md:grid-cols-[1fr_1.4fr] md:gap-16 md:p-12">
          <h2 className="t-seccion">{f.privacidad.titulo}</h2>
          <div>
            <p className="text-lg text-suave">{f.privacidad.texto}</p>
            <p className="mt-6">
              <Link href="/privacidad#telemetria" className="enlace">
                Qué datos se recogen
              </Link>
            </p>
          </div>
        </Revelar>
      </div>
    </section>
  );
}
