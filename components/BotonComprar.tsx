"use client";

import { useState } from "react";
import { iniciarCompra } from "@/lib/pagos";
import { clasesBoton } from "./Boton";

export default function BotonComprar({ variante = "oscuro" }: { variante?: "oscuro" | "primario" }) {
  const [mensaje, setMensaje] = useState("");
  const [ocupado, setOcupado] = useState(false);

  async function comprar() {
    setOcupado(true);
    const r = await iniciarCompra("premium");
    if (r.estado === "redirigir") window.location.assign(r.url);
    else setMensaje(r.mensaje);
    setOcupado(false);
  }

  return (
    <div>
      <button type="button" onClick={comprar} disabled={ocupado} className={clasesBoton(variante, "w-full")}>
        Comprar Premium
      </button>
      <p role="status" className="mt-3 min-h-6 text-sm text-tenue-crema">
        {mensaje}
      </p>
    </div>
  );
}
