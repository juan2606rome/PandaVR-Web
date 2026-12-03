"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Punto from "../Punto";

const SALIDA = [0.22, 1, 0.36, 1] as const;

/** Biblioteca genérica: categorías inventadas, sin juegos ni arte reales. */
const portadas = [
  { nombre: "Ritmo", fondo: "#1f4f4c", trazo: "#3fb5aa", forma: "anillos" },
  { nombre: "Carreras", fondo: "#5a2327", trazo: "#e0645e", forma: "rayas" },
  { nombre: "Espacio", fondo: "#1f2547", trazo: "#8e9cf0", forma: "puntos" },
  { nombre: "Puzles", fondo: "#4d4219", trazo: "#d9b44a", forma: "cuadros" },
  { nombre: "Aventura", fondo: "#20402a", trazo: "#5fbf7f", forma: "montes" },
  { nombre: "Deportes", fondo: "#2c3340", trazo: "#aab4c2", forma: "pelota" },
] as const;

function Forma({ tipo, color }: { tipo: (typeof portadas)[number]["forma"]; color: string }) {
  switch (tipo) {
    case "anillos":
      return (
        <g fill="none" stroke={color} strokeWidth="1.5">
          <circle cx="34" cy="16" r="5" />
          <circle cx="34" cy="16" r="10" opacity="0.7" />
          <circle cx="34" cy="16" r="15" opacity="0.4" />
        </g>
      );
    case "rayas":
      return (
        <g fill={color}>
          <path d="M18 32L34 0h6L24 32z" />
          <path d="M30 32L46 0h4L34 32z" opacity="0.6" />
        </g>
      );
    case "puntos":
      return (
        <g fill={color}>
          <circle cx="34" cy="14" r="7" />
          <circle cx="16" cy="8" r="1.5" />
          <circle cx="46" cy="26" r="1.5" />
          <circle cx="20" cy="26" r="1.5" />
        </g>
      );
    case "cuadros":
      return (
        <g fill={color}>
          <rect x="20" y="6" width="12" height="12" rx="2" />
          <rect x="34" y="6" width="12" height="12" rx="2" opacity="0.6" />
          <rect x="34" y="20" width="12" height="12" rx="2" />
        </g>
      );
    case "montes":
      return (
        <g fill={color}>
          <path d="M14 32L28 10l14 22z" />
          <path d="M30 32l10-14 10 14z" opacity="0.6" />
        </g>
      );
    case "pelota":
      return (
        <g fill="none" stroke={color} strokeWidth="1.5">
          <circle cx="34" cy="16" r="12" />
          <path d="M22 16h24M34 4v24" opacity="0.5" />
        </g>
      );
  }
}

/** Mini ventanas de vidrio que flotan alrededor del visor (solo escritorio). */
function Ventana({ className, retraso, children }: { className: string; retraso: number; children: React.ReactNode }) {
  const reducido = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className={`panel absolute hidden items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium text-tinta md:flex ${className}`}
      style={{ borderRadius: "1.1rem" }}
      initial={{ opacity: 0, y: 10 }}
      animate={reducido ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -6, 0] }}
      transition={reducido ? { duration: 0 } : { opacity: { delay: retraso, duration: 0.5 }, y: { delay: retraso, duration: 6, repeat: Infinity, ease: "easeInOut" } }}
    >
      {children}
    </motion.div>
  );
}

const Marca = ({ color }: { color: string }) => <span className="inline-block size-2.5 rounded-full" style={{ background: color }} />;

/** Visor visto de frente. Coordenadas en un lienzo de 640 x 520; la pantalla es HTML para que el texto no baje de 11 px. */
export default function HeroVisual() {
  const reducido = useReducedMotion();
  // Parallax muy sutil al bajar la página (desactivado con movimiento reducido)
  const { scrollY } = useScroll();
  const desplazamiento = useTransform(scrollY, [0, 600], [0, reducido ? 0 : 24]);
  const t = (delay: number, duration: number) => (reducido ? { duration: 0 } : { delay, duration, ease: SALIDA });

  return (
    <div className="overflow-hidden">
      <motion.div
        style={{ y: desplazamiento }}
        role="img"
        aria-label="Un celular entra en la ranura del visor, la pantalla se enciende y muestra una biblioteca de juegos conectada a SteamVR"
        className="relative -ml-[10%] aspect-[640/520] w-[120%] md:ml-0 md:w-full"
      >
        {/* Luz ambiental detrás del visor */}
        <div
          aria-hidden="true"
          className="absolute inset-[6%] rounded-full"
          style={{ background: "radial-gradient(closest-side, rgb(10 132 255 / 0.22), transparent)" }}
        />
        <svg viewBox="0 0 640 520" className="absolute inset-0 size-full" aria-hidden="true">
          <defs>
            <linearGradient id="hv-cuerpo" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#dde4ef" />
            </linearGradient>
            <linearGradient id="hv-banda" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f6f8fc" />
              <stop offset="1" stopColor="#e3e9f3" />
            </linearGradient>
            <linearGradient id="hv-telefono" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fdfdff" />
              <stop offset="1" stopColor="#d6deeb" />
            </linearGradient>
            <linearGradient id="hv-reflejo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <filter id="hv-sombra" x="-20%" y="-100%" width="140%" height="300%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
            <clipPath id="hv-recorte">
              <rect x="0" y="0" width="640" height="240" />
            </clipPath>
            <path id="hv-forma" d="M132 226H508a52 52 0 0 1 52 52V414a52 52 0 0 1-52 52H388C362 466 372 432 320 432S278 466 252 466H132a52 52 0 0 1-52-52V278a52 52 0 0 1 52-52Z" />
            <clipPath id="hv-cuerpo-recorte">
              <use href="#hv-forma" />
            </clipPath>
          </defs>

          {/* Sombra de contacto suave y azulada */}
          <ellipse cx="320" cy="488" rx="236" ry="14" fill="#1e3557" opacity="0.28" filter="url(#hv-sombra)" />

          {/* Tiras laterales */}
          <rect x="38" y="312" width="52" height="84" rx="16" fill="#e3e9f3" stroke="rgb(15 23 42 / 0.12)" />
          <rect x="550" y="312" width="52" height="84" rx="16" fill="#e3e9f3" stroke="rgb(15 23 42 / 0.12)" />

          {/* Cuerpo del visor */}
          <use href="#hv-forma" fill="url(#hv-cuerpo)" />
          <g clipPath="url(#hv-cuerpo-recorte)">
            <rect x="80" y="226" width="480" height="34" fill="url(#hv-banda)" />
            <path d="M80 260H560" stroke="rgb(15 23 42 / 0.1)" />
            <path d="M80 261H560" stroke="rgb(255 255 255 / 0.9)" />
            <rect x="80" y="226" width="480" height="240" fill="none" stroke="rgb(255 255 255 / 0.5)" strokeWidth="8" />
          </g>
          <path d="M132 226.5H508a52 52 0 0 1 52 52" fill="none" stroke="#ffffff" strokeWidth="2" />
          <use href="#hv-forma" fill="none" stroke="rgb(15 23 42 / 0.14)" />

          {/* Ranura frontal */}
          <rect x="168" y="236" width="304" height="8" rx="4" fill="#2b3447" />
          <path d="M172 245.5H468" stroke="rgb(255 255 255 / 0.9)" />

          {/* Ventana de la pantalla: cristal oscuro */}
          <rect x="108" y="274" width="424" height="150" rx="26" fill="#0e1526" stroke="rgb(15 23 42 / 0.2)" />
          <path d="M134 274H250L180 424H134a26 26 0 0 1-26-26V300a26 26 0 0 1 26-26Z" fill="url(#hv-reflejo)" opacity="0.7" />

          {/* Celular entrando por la ranura (se recorta en la ranura) */}
          <g clipPath="url(#hv-recorte)">
            <motion.g
              initial={{ y: 0 }}
              animate={{ y: 190 }}
              transition={t(0.5, 1.2)}
            >
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={t(0, 0.4)}
              >
                <g transform="translate(172 56)">
                  <rect width="296" height="112" rx="16" fill="url(#hv-telefono)" stroke="rgb(15 23 42 / 0.2)" />
                  <rect x="12" y="12" width="68" height="44" rx="12" fill="#e3e9f3" stroke="rgb(15 23 42 / 0.14)" />
                  <circle cx="32" cy="34" r="10" fill="#1b2335" stroke="rgb(15 23 42 / 0.3)" />
                  <circle cx="60" cy="34" r="10" fill="#1b2335" stroke="rgb(15 23 42 / 0.3)" />
                  <path d="M258 96h22" stroke="rgb(15 23 42 / 0.25)" strokeLinecap="round" />
                </g>
              </motion.g>
            </motion.g>
          </g>
        </svg>

        <Ventana className="left-[1%] top-[3%]" retraso={2.4}>
          <span className="flex gap-1">
            <Marca color="#d6403a" />
            <Marca color="#2f9e5a" />
          </span>
          Mandos: 2 conectados
        </Ventana>
        <Ventana className="right-[1%] top-[10%]" retraso={2.7}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#0062cc" strokeWidth="1.8" strokeLinecap="round">
            <path d="M3 9a13 13 0 0 1 18 0M6 12.5a8.5 8.5 0 0 1 12 0M9 16a4 4 0 0 1 6 0" />
            <circle cx="12" cy="19" r="1" fill="#0062cc" />
          </svg>
          Wi-Fi 5 GHz · señal buena
        </Ventana>
        <Ventana className="left-[3%] top-[24%]" retraso={3}>
          <Punto />
          Guardián activo
        </Ventana>

        {/* Pantalla encendida: biblioteca de juegos */}
        <motion.div
          className="absolute overflow-hidden rounded-2xl bg-[#0e1526] md:rounded-3xl"
          style={{ left: "17.1%", top: "53.1%", width: "65.8%", height: "28.4%" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={t(1.9, 0.4)}
        >
          <div className="flex size-full flex-col gap-1.5 p-2 md:gap-2 md:p-3">
            <div className="flex items-center justify-between text-[11px] leading-4 text-white/70">
              <span>Biblioteca</span>
              <motion.span
                className="flex items-center gap-1.5 text-white/85"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={t(3.0, 0.4)}
              >
                <Punto />
                Conectado a SteamVR
              </motion.span>
            </div>
            <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-1.5 md:grid-cols-3 md:gap-2">
              {portadas.map((p, i) => (
                <motion.div
                  key={p.nombre}
                  className={`relative flex items-end overflow-hidden rounded-lg px-2 py-1.5 ${i > 3 ? "hidden md:flex" : ""}`}
                  style={{ background: p.fondo }}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={t(2.3 + i * 0.07, 0.4)}
                >
                  <svg viewBox="0 0 48 32" preserveAspectRatio="xMaxYMid slice" className="absolute inset-y-0 right-0 h-full w-3/5" aria-hidden="true">
                    <Forma tipo={p.forma} color={p.trazo} />
                  </svg>
                  <span className="relative text-[11px] font-medium leading-4 text-white">{p.nombre}</span>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.1] via-transparent to-transparent" />
        </motion.div>
      </motion.div>
    </div>
  );
}
