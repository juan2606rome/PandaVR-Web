"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSesion } from "@/lib/auth";
import { clasesBoton } from "./Boton";
import { useIdioma } from "@/lib/i18n/cliente";

type Proveedor = "wompi" | "paypal";

/** Compra de Premium con Wompi (COP) o PayPal (USD). Sin sesión lleva a iniciar sesión. */
export default function BotonComprar({ variante = "primario" }: { variante?: "primario" | "secundario" }) {
  const router = useRouter();
  const { sesion } = useSesion();
  const { t } = useIdioma();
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
      setMensaje(j?.error === "no_configurado" ? t.comun.cuentasNoDisponibles : t.planes.errorPago);
    } catch {
      setMensaje(t.planes.errorPago);
    }
    setOcupado(false);
  }

  return (
    <div className="space-y-3">
      <button type="button" onClick={() => comprar("wompi")} disabled={ocupado} className={clasesBoton(variante, "w-full")}>
        {t.planes.comprarWompi}
      </button>
      <button type="button" onClick={() => comprar("paypal")} disabled={ocupado} className={clasesBoton(variante, "w-full")}>
        {t.planes.comprarPaypal}
      </button>
      <p role="status" className="min-h-6 text-sm text-suave">
        {mensaje}
      </p>
    </div>
  );
}
