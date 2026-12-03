import type { Metadata } from "next";
import Link from "next/link";
import Legal from "@/components/Legal";
import { sitio } from "@/lib/datos";

export const metadata: Metadata = { title: "Privacidad y telemetría" };

export default function Privacidad() {
  return (
    <Legal titulo="Privacidad y telemetría">
      <p>
        Esta política explica qué datos trata PandaVR cuando usas este sitio y las apps de Windows y Android, y cómo controlarlos.
      </p>

      <h2>Datos de tu cuenta</h2>
      <p>
        Para crear tu cuenta guardamos tu correo electrónico y tu plan o licencia. Las contraseñas se almacenan cifradas por el proveedor de autenticación y no las vemos.
      </p>

      <h2 id="telemetria">Telemetría</h2>
      <p>
        La telemetría está <strong>activada por defecto</strong> y sirve para corregir errores y mejorar el rendimiento. Puedes desactivarla en cualquier momento desde{" "}
        <Link href="/cuenta">Mi cuenta</Link>.
      </p>
      <p>Lo que se recoge:</p>
      <ul>
        <li>Versión de la app y del sistema operativo.</li>
        <li>Modelo del celular y características generales del equipo (por ejemplo, si tiene giroscopio).</li>
        <li>Métricas técnicas de la sesión: duración, estado de la conexión y valores de latencia y fotogramas.</li>
        <li>Informes de errores y fallos de la app.</li>
      </ul>
      <p>Lo que no se recoge:</p>
      <ul>
        <li>El video que se transmite al visor ni lo que ve la cámara del celular o del PC.</li>
        <li>El contenido de tus juegos, tu biblioteca de Steam ni tus archivos.</li>
        <li>Tu ubicación.</li>
      </ul>
      <p>
        Si desactivas la telemetría, las apps dejan de enviar estos datos. Los datos ya enviados se eliminan al pedir el borrado (ver más abajo).
      </p>

      <h2>Pagos</h2>
      <p>
        Los pagos los procesa un proveedor externo. No vemos ni guardamos los datos de tu tarjeta; solo recibimos la confirmación de la compra para activar tu licencia.
      </p>

      <h2 id="borrado">Borrado de datos</h2>
      <p>
        Puedes pedir en cualquier momento que borremos tu cuenta y los datos asociados, incluida la telemetría, escribiendo a{" "}
        <a href={`mailto:${sitio.correoSoporte}`}>{sitio.correoSoporte}</a> desde el correo de tu cuenta. Lo haremos en un plazo razonable y te avisaremos al terminar.
      </p>

      <h2>Cambios</h2>
      <p>Si cambiamos esta política, publicaremos la nueva versión aquí con su fecha.</p>
    </Legal>
  );
}
