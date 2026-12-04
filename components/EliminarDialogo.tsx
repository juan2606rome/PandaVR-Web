"use client";

import { useRef, useState } from "react";
import { useIdioma } from "@/lib/i18n/cliente";
import Boton from "./Boton";

/** Botón de peligro + diálogo de confirmación: hay que escribir la palabra clave. `alConfirmar` lanza si falla. */
export default function EliminarDialogo({ boton, alConfirmar }: { boton: string; alConfirmar: () => Promise<void> }) {
  const { t } = useIdioma();
  const e = t.eliminar;
  const dialogo = useRef<HTMLDialogElement>(null);
  const [texto, setTexto] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState(false);

  async function confirmar() {
    setOcupado(true);
    setError(false);
    try {
      await alConfirmar();
      dialogo.current?.close();
    } catch {
      setError(true);
    }
    setOcupado(false);
  }

  return (
    <>
      <Boton variante="secundario" className="!text-error" onClick={() => dialogo.current?.showModal()}>
        {boton}
      </Boton>
      <dialog
        ref={dialogo}
        onClose={() => setTexto("")}
        aria-labelledby="tit-eliminar"
        className="panel panel-fuerte m-auto w-full max-w-md p-8 text-tinta backdrop:bg-tinta/35 backdrop:backdrop-blur-sm"
      >
        <h2 id="tit-eliminar" className="t-tarjeta">
          {e.dialogo}
        </h2>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-suave">
          {e.lista.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="mt-4 text-suave">{e.aviso}</p>
        <label htmlFor="conf-eliminar" className="mt-6 block text-sm text-suave">
          {e.escribe.replace("{p}", e.palabra)}
        </label>
        <input
          id="conf-eliminar"
          value={texto}
          onChange={(ev) => setTexto(ev.target.value)}
          autoComplete="off"
          spellCheck={false}
          className="campo mt-2"
        />
        <p role="alert" className="mt-3 min-h-6 text-sm text-error">
          {error && e.error}
        </p>
        <div className="mt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={confirmar}
            disabled={ocupado || texto.trim() !== e.palabra}
            className="inline-flex h-12 cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-error px-6 font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {e.confirmar}
          </button>
          <Boton variante="secundario" onClick={() => dialogo.current?.close()}>
            {e.cancelar}
          </Boton>
        </div>
      </dialog>
    </>
  );
}
