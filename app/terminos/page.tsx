import type { Metadata } from "next";
import Link from "next/link";
import Legal from "@/components/Legal";
import { sitio } from "@/lib/datos";

export const metadata: Metadata = { title: "Términos de uso" };

export default function Terminos() {
  return (
    <Legal titulo="Términos de uso">
      <p>Al usar PandaVR aceptas estos términos. Si no estás de acuerdo, no uses el servicio.</p>

      <h2>El servicio</h2>
      <p>
        PandaVR permite usar un celular Android como visor de realidad virtual para SteamVR en un PC con Windows. Funciona junto con software de terceros, como SteamVR y ALVR, que tienen sus propios términos.
      </p>

      <h2>Tu cuenta</h2>
      <p>
        Eres responsable de mantener segura tu cuenta y de lo que ocurra con ella. Debes darnos un correo válido.
      </p>

      <h2>Licencia y planes</h2>
      <p>
        El plan Gratis tiene funciones limitadas (un mando, solo rotación). El plan Premium se paga una sola vez y activa la licencia en tu cuenta. La licencia es personal e intransferible. Las condiciones de reembolso se mostrarán en la compra.
      </p>

      <h2>Uso aceptable</h2>
      <ul>
        <li>No copies, vendas ni redistribuyas la app ni tu licencia.</li>
        <li>No intentes eludir los límites del plan Gratis.</li>
        <li>No uses el servicio para dañar a otras personas o sistemas.</li>
      </ul>

      <h2>Seguridad física</h2>
      <p>
        La realidad virtual te aísla de lo que te rodea. Juega en un espacio despejado, con descansos, y detente si sientes mareo o malestar.
      </p>

      <h2>Garantía y responsabilidad</h2>
      <p>
        PandaVR se ofrece tal cual. El rendimiento depende de tu PC, tu celular y tu red, y no podemos garantizar que funcione con todos los juegos o equipos. En lo permitido por la ley, no respondemos por daños indirectos.
      </p>

      <h2>Datos personales</h2>
      <p>
        El tratamiento de datos se explica en la <Link href="/privacidad">política de privacidad</Link>.
      </p>

      <h2>Contacto</h2>
      <p>
        Escríbenos a <a href={`mailto:${sitio.correoSoporte}`}>{sitio.correoSoporte}</a>.
      </p>
    </Legal>
  );
}
