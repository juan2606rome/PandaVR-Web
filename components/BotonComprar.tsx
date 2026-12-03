"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSesion } from "@/lib/auth";
import { clasesBoton } from "./Boton";

type Proveedor = "wompi" | "paypal";

/** Compra de Premium con Wompi (COP) o PayPal (USD). Sin sesión lleva a iniciar sesión. */
export default function BotonComprar({ variante = "oscuro" }: { variante?: "oscuro" | "primario" }) {
  const router = useRouter();
  const { sesion } = useSesion();
  const [mensaje, setMensaje] = useState("");
  const [ocupado, setOcupado] = useState(false);

  async function comprar(proveedor: Proveedor) {
    if (!sesion) {
      router.push("/iniciar-sesion?next=/precios");
      return;
    }
    setOcupado(true);
    setMensaje("");
    try {
      const r = await fetch(`/api/pagos/${proveedor}`, { method: "POST", headers: { Authorization: `Bearer ${sesion.token}` } });
      const j = await r.json().catch(() => null);
      if (r.ok && j?.url) {
        window.location.assign(j.url);
        return;
      }
      setMensaje(j?.mensaje ?? "No pudimos iniciar el pago. Inténtalo de nuevo.");
    } catch {
      setMensaje("No pudimos iniciar el pago. Inténtalo de nuevo.");
    }
    setOcupado(false);
  }

  return (
    <div className="space-y-3">
      <button type="button" onClick={() => comprar("wompi")} disabled={ocupado} className={clasesBoton(variante, "w-full")}>
        Comprar con Wompi (COP)
      </button>
      <button type="button" onClick={() => comprar("paypal")} disabled={ocupado} className={clasesBoton(variante, "w-full")}>
        Comprar con PayPal (USD)
      </button>
      <p role="status" className="min-h-6 text-sm text-tenue-crema">
        {mensaje}
      </p>
    </div>
  );
}
