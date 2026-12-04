"use client";

import { useId, useState } from "react";
import { useSesion } from "@/lib/auth";
import { useIdioma } from "@/lib/i18n/cliente";
import Boton from "./Boton";

const CATEGORIAS = ["licencia_pago", "instalacion", "conexion", "cuenta", "otro"] as const;

export default function FormSoporte() {
  const id = useId();
  const { t } = useIdioma();
  const { sesion } = useSesion();
  const [estado, setEstado] = useState<"" | "ok" | "error">("");
  const [ocupado, setOcupado] = useState(false);
  const s = t.soporte;

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formulario = e.currentTarget;
    setOcupado(true);
    try {
      const r = await fetch("/api/soporte", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(formulario))),
      });
      setEstado(r.ok ? "ok" : "error");
      if (r.ok) formulario.reset();
    } catch {
      setEstado("error");
    }
    setOcupado(false);
  }

  return (
    <form onSubmit={enviar} className="panel max-w-xl p-8">
      <div>
        <label htmlFor={`${id}-nombre`} className="text-sm text-suave">{s.nombre}</label>
        <input id={`${id}-nombre`} name="nombre" required maxLength={100} autoComplete="name" className="campo mt-2" />
      </div>
      <div className="mt-5">
        <label htmlFor={`${id}-correo`} className="text-sm text-suave">{s.correo}</label>
        {/* key: con sesión el valor llega después de hidratar y debe reiniciar el campo. */}
        <input
          key={sesion?.correo ?? ""}
          id={`${id}-correo`}
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          defaultValue={sesion?.correo}
          readOnly={Boolean(sesion)}
          className="campo mt-2"
        />
      </div>
      <div className="mt-5">
        <label htmlFor={`${id}-cat`} className="text-sm text-suave">{s.categoria}</label>
        <select id={`${id}-cat`} name="categoria" required className="campo mt-2">
          {CATEGORIAS.map((c) => (
            <option key={c} value={c}>{s.categorias[c]}</option>
          ))}
        </select>
      </div>
      <div className="mt-5">
        <label htmlFor={`${id}-msg`} className="text-sm text-suave">{s.mensaje}</label>
        <textarea id={`${id}-msg`} name="mensaje" required maxLength={4000} rows={6} className="campo mt-2 h-auto py-3" />
      </div>
      {/* Señuelo anti-bots: las personas no lo ven; si llega con texto, se rechaza. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <input name="sitio_web" tabIndex={-1} autoComplete="off" />
      </div>
      <p role="status" className={`mt-4 min-h-6 text-sm ${estado === "error" ? "text-error" : ""}`}>
        {estado === "ok" && s.enviado}
        {estado === "error" && s.error}
      </p>
      <Boton type="submit" className="mt-2 w-full" disabled={ocupado}>{s.enviar}</Boton>
    </form>
  );
}
