import Punto from "../Punto";
import { obtenerIdioma } from "@/lib/i18n";

const marco = "panel flex h-64 items-center justify-center overflow-hidden p-4";

/** Paso 1: mini ventana del instalador en Windows. */
export async function IlustracionInstalador() {
  const { t } = await obtenerIdioma();
  const filas = ["SteamVR", "ALVR"];
  return (
    <div className={marco} role="img" aria-label={t.pasos.instaladorAria}>
      <div className="w-full max-w-72 rounded-2xl bg-white shadow-ventana" aria-hidden="true">
        <div className="flex h-9 items-center justify-between border-b border-linea px-3">
          <span className="text-xs font-medium text-suave">{t.pasos.instalador}</span>
          <span className="flex gap-1">
            <span className="size-2 rounded-full bg-hundido" />
            <span className="size-2 rounded-full bg-hundido" />
            <span className="size-2 rounded-full bg-hundido" />
          </span>
        </div>
        <div className="space-y-3 p-4">
          {filas.map((f) => (
            <div key={f} className="flex items-center justify-between text-sm">
              <span>{f}</span>
              <span className="flex items-center gap-2 text-xs text-suave">
                <Punto />
                {t.pasos.listo}
              </span>
            </div>
          ))}
          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span>{t.pasos.paraWindows}</span>
              <span className="text-xs text-suave tabular-nums">72%</span>
            </div>
            <div className="h-1.5 rounded-full bg-hundido">
              <div className="h-1.5 w-[72%] rounded-full bg-acento" />
            </div>
          </div>
          <div className="flex justify-end pt-1">
            <span className="inline-flex h-8 items-center rounded-full bg-acento-fuerte px-4 text-xs font-medium text-white">{t.pasos.instalar}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Paso 2: el celular busca el PC en la red. */
export async function IlustracionCelular() {
  const { t } = await obtenerIdioma();
  return (
    <div className={marco} role="img" aria-label={t.pasos.celularAria}>
      <div className="h-full max-h-56 w-36 rounded-[2rem] bg-white p-3 shadow-ventana ring-4 ring-[#e6ebf4]" aria-hidden="true">
        <div className="mx-auto h-1 w-10 rounded-full bg-hundido" />
        <div className="mt-6 flex flex-col items-center gap-3 text-center">
          <svg viewBox="0 0 48 40" className="w-12 text-acento-fuerte" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 14a30 30 0 0 1 40 0" opacity="0.4" />
            <path d="M11 22a20 20 0 0 1 26 0" opacity="0.7" />
            <path d="M18 30a10 10 0 0 1 12 0" />
            <circle cx="24" cy="37" r="1.5" fill="currentColor" />
          </svg>
          <span className="text-xs text-suave">{t.pasos.buscando}</span>
        </div>
        <div className="mt-5 flex items-center justify-between rounded-xl bg-hundido px-2 py-2 text-xs">
          <span>{t.pasos.pcSala}</span>
          <span className="text-tenue">Wi-Fi</span>
        </div>
      </div>
    </div>
  );
}

/** Paso 3: visor puesto, pantalla lista. */
export async function IlustracionVisor() {
  const { t } = await obtenerIdioma();
  return (
    <div className={marco} role="img" aria-label={t.pasos.visorAria}>
      <svg viewBox="0 0 240 160" className="w-full max-w-72" aria-hidden="true">
        <defs>
          <linearGradient id="pv-cuerpo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#dfe5ef" />
          </linearGradient>
        </defs>
        <ellipse cx="120" cy="146" rx="84" ry="6" fill="#1e3557" opacity="0.14" />
        <rect x="6" y="52" width="228" height="40" rx="20" fill="#dfe5ef" stroke="rgb(15 23 42 / 0.12)" />
        <path d="M60 40H180a30 30 0 0 1 30 30V102a30 30 0 0 1-30 30H146C132 132 136 114 120 114S108 132 94 132H60A30 30 0 0 1 30 102V70A30 30 0 0 1 60 40Z" fill="url(#pv-cuerpo)" stroke="rgb(15 23 42 / 0.16)" />
        <path d="M60 40.5H180a30 30 0 0 1 30 30" fill="none" stroke="#fff" strokeWidth="1.5" />
        <rect x="44" y="56" width="152" height="46" rx="14" fill="#0e1526" />
        <circle cx="94" cy="79" r="4" fill="#0a84ff" />
        <text x="106" y="84" fontSize="14" fill="#ffffff" fontFamily="var(--font-interfaz)">{t.pasos.listo}</text>
      </svg>
    </div>
  );
}
