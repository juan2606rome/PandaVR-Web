"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import RequiereSesion from "./RequiereSesion";
import Boton from "./Boton";
import { cerrarSesion } from "@/lib/auth";
import { useIdioma } from "@/lib/i18n/cliente";

type Estado = "elegir" | "concediendo" | "volviendo" | "otroEquipo" | "sinClave" | "error";

type Datos = { puerto: number; state: string; reto: string };

function Conectar({ correo, token, datos, elegir, volverA }: { correo: string; token: string; datos: Datos; elegir: boolean; volverA: string }) {
  const { t } = useIdioma();
  const p = t.pc;
  const movil = typeof navigator !== "undefined" && /Android|iPhone|iPad/i.test(navigator.userAgent);
  const [estado, setEstado] = useState<Estado>(movil ? "otroEquipo" : elegir ? "elegir" : "concediendo");
  const iniciado = useRef(false);

  useEffect(() => {
    if (estado !== "concediendo" || iniciado.current) return;
    iniciado.current = true;
    (async () => {
      try {
        const r = await fetch("/api/auth/dispositivo", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({ accion: "conceder", reto: datos.reto }),
        });
        const d = (await r.json().catch(() => null)) as { concesion?: string; error?: string } | null;
        if (r.ok && d?.concesion) {
          setEstado("volviendo");
          window.location.replace(
            `http://127.0.0.1:${datos.puerto}/pandavr?concesion=${encodeURIComponent(d.concesion)}&state=${encodeURIComponent(datos.state)}`,
          );
        } else {
          setEstado(d?.error === "sin_clave_firma" ? "sinClave" : "error");
        }
      } catch {
        setEstado("error");
      }
    })();
  }, [estado, token, datos]);

  if (estado === "elegir") {
    return (
      <div className="max-w-xl panel p-8">
        <h2 className="t-tarjeta">{p.titulo}</h2>
        <p className="mt-3 text-suave">{p.descripcion}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Boton variante="primario" onClick={() => setEstado("concediendo")}>
            {p.continuarComo} {correo}
          </Boton>
          <Boton
            variante="secundario"
            onClick={async () => {
              await cerrarSesion();
              // Misma URL sin `cuenta=elegir`: tras entrar con la otra cuenta se concede solo.
              window.location.replace(volverA);
            }}
          >
            {p.otraCuenta}
          </Boton>
        </div>
      </div>
    );
  }

  const texto = {
    concediendo: p.volviendo,
    volviendo: p.volviendo,
    otroEquipo: p.otroEquipo,
    sinClave: p.sinClave,
    error: p.error,
  }[estado];
  const falla = estado === "otroEquipo" || estado === "sinClave" || estado === "error";
  return (
    <div className="max-w-xl panel p-8" role={falla ? "alert" : "status"}>
      <p className={falla ? "text-error" : "text-suave"}>{texto}</p>
    </div>
  );
}

/** Debe renderizarse dentro de <Suspense> (usa useSearchParams). */
export default function PcPanel() {
  const { t } = useIdioma();
  const q = useSearchParams();
  const puerto = Number(q.get("puerto"));
  const state = q.get("state") ?? "";
  const reto = q.get("reto") ?? "";
  const valido =
    /^\d{4,5}$/.test(q.get("puerto") ?? "") &&
    puerto >= 1024 &&
    puerto <= 65535 &&
    /^[A-Za-z0-9_-]{16,128}$/.test(state) &&
    /^[A-Za-z0-9_-]{43}$/.test(reto);
  if (!valido) {
    return (
      <div className="max-w-xl panel p-8" role="alert">
        <p className="text-error">{t.pc.enlaceInvalido}</p>
      </div>
    );
  }
  const base = new URLSearchParams(q.toString());
  base.delete("cuenta");
  const volverA = `/auth/pc?${base.toString()}`;
  return (
    <RequiereSesion motivo={t.pc.motivo} volverA={volverA}>
      {(sesion) => (
        <Conectar
          correo={sesion.correo}
          token={sesion.token}
          datos={{ puerto, state, reto }}
          elegir={q.get("cuenta") === "elegir"}
          volverA={volverA}
        />
      )}
    </RequiereSesion>
  );
}
