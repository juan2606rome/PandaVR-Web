"use client";

import type { ComponentType } from "react";
import { motion, useReducedMotion, type TargetAndTransition } from "motion/react";

const SALIDA = [0.22, 1, 0.36, 1] as const;
const LINEA = "rgb(15 23 42 / 0.2)";
const CUERPO = "#e6ebf4";
const CRISTAL = "#0e1526";

type Props = { activa: boolean };
type Objetivo = Record<string, string | number | number[]>;

/**
 * Cada elemento anima de `fuera` a `dentro` cuando la escena se activa (una sola pasada, sin bucles).
 * Al desactivarse vuelve a `fuera` después de que la escena se desvanezca. Con movimiento reducido salta al estado final.
 */
function useAnim(activa: boolean) {
  const reducido = useReducedMotion();
  return (fuera: Objetivo, dentro: Objetivo, retraso = 0, duracion = 0.5) => ({
    initial: fuera as TargetAndTransition,
    animate: (activa
      ? { ...dentro, transition: reducido ? { duration: 0 } : { delay: retraso, duration: duracion, ease: SALIDA } }
      : { ...fuera, transition: { duration: 0, delay: 0.4 } }) as TargetAndTransition,
  });
}

function Lienzo({ etiqueta, children }: { etiqueta: string; children: React.ReactNode }) {
  return (
    <div className="panel claro overflow-hidden">
      <svg viewBox="0 0 400 340" role="img" aria-label={etiqueta} className="block w-full">
        {children}
        {/* Barra de ventana flotante, como en visionOS */}
        <rect x="168" y="328" width="64" height="5" rx="2.5" fill="rgb(15 23 42 / 0.22)" />
      </svg>
    </div>
  );
}

const cuerpoVisor =
  "M-36 -28H36A16 16 0 0 1 52 -12V12A16 16 0 0 1 36 28H14C8 28 8 18 0 18S-8 28 -14 28H-36A16 16 0 0 1 -52 12V-12A16 16 0 0 1 -36 -28Z";

/** 1. Seis grados de libertad: el visor se mueve y gira solo, sobre ejes sutiles. */
function SeisGrados({ activa }: Props) {
  const a = useAnim(activa);
  return (
    <Lienzo etiqueta="Un visor se desplaza y gira sobre tres ejes: lados, arriba y adelante">
      <g stroke={LINEA} strokeWidth="1" fill="none">
        <path d="M56 160H344" />
        <path d="M200 48V272" />
        <path d="M128 228L272 92" strokeDasharray="3 5" />
      </g>
      <g className="fill-tenue" fontSize="13">
        <text x="344" y="182" textAnchor="end">lados</text>
        <text x="208" y="56">arriba</text>
        <text x="280" y="92">adelante</text>
      </g>
      <g transform="translate(200 160)">
        <motion.g {...a({ x: 0, y: 0, rotate: 0, scale: 1 }, { x: [0, 44, -36, 0], y: [0, -28, 20, 0], rotate: [0, -10, 12, 0], scale: [1, 1, 1.14, 1] }, 0.2, 3.2)}>
          <path d={cuerpoVisor} fill={CUERPO} stroke={LINEA} />
          <rect x="-40" y="-16" width="80" height="26" rx="8" fill={CRISTAL} />
        </motion.g>
      </g>
      <motion.g fontSize="13" {...a({ opacity: 0 }, { opacity: 1 }, 3.2, 0.4)}>
        <text x="28" y="296" className="fill-suave">giro</text>
        <text x="112" y="296" className="fill-tenue">cabeceo · guiñada · alabeo</text>
        <text x="28" y="318" className="fill-suave">posición</text>
        <text x="112" y="318" className="fill-tenue">lados · arriba · adelante</text>
      </motion.g>
    </Lienzo>
  );
}

/** 2. Baja latencia: paquetes de vídeo viajan del PC al celular. */
function Latencia({ activa }: Props) {
  const a = useAnim(activa);
  const reducido = useReducedMotion();
  const paquetes = [0, 1, 2, 3, 4];
  return (
    <Lienzo etiqueta="Paquetes de vídeo viajan por Wi-Fi del PC al celular">
      <g fill="none" stroke={LINEA} strokeWidth="1.5">
        <rect x="28" y="96" width="88" height="60" rx="8" fill={CUERPO} />
        <path d="M72 156v18M52 174h40" />
        <rect x="292" y="84" width="52" height="96" rx="10" fill={CUERPO} />
        <path d="M122 126H286" strokeDasharray="2 6" />
      </g>
      <g className="fill-tenue" fontSize="13" textAnchor="middle">
        <text x="72" y="204">PC</text>
        <text x="318" y="204">celular</text>
      </g>
      {paquetes.map((i) => (
        <motion.rect
          key={i}
          x="124"
          y="121"
          width="18"
          height="10"
          rx="3"
          fill="#0a84ff"
          initial={{ x: 0, opacity: 0 }}
          animate={
            activa
              ? { x: 142, opacity: [0, 1, 1, 0], transition: reducido ? { duration: 0 } : { x: { delay: 0.2 + i * 0.32, duration: 1.1, ease: SALIDA }, opacity: { delay: 0.2 + i * 0.32, duration: 1.1, times: [0, 0.15, 0.85, 1] } } }
              : { x: 0, opacity: 0, transition: { duration: 0, delay: 0.4 } }
          }
        />
      ))}
      <motion.g {...a({ opacity: 0 }, { opacity: 1 }, 1.8, 0.4)}>
        <text x="204" y="104" textAnchor="middle" className="fill-suave" fontSize="13">Wi-Fi 5 GHz</text>
      </motion.g>
    </Lienzo>
  );
}

/** 3. Mandos con tu celular: otro celular apunta con un rayo. */
function Mandos({ activa }: Props) {
  const a = useAnim(activa);
  return (
    <Lienzo etiqueta="Un celular usado como mando apunta con un rayo a un botón del menú">
      <g fill={CUERPO} stroke={LINEA} strokeWidth="1.5">
        <rect x="236" y="48" width="132" height="104" rx="12" fill="#ffffff" />
      </g>
      <g fill="rgb(15 23 42 / 0.12)">
        <rect x="252" y="64" width="64" height="8" rx="4" />
        <rect x="252" y="82" width="100" height="6" rx="3" />
        <rect x="252" y="94" width="84" height="6" rx="3" />
      </g>
      <motion.rect x="252" y="112" width="100" height="28" rx="8" fill="#dbe7f8" stroke={LINEA} strokeWidth="1.5" {...a({ stroke: "rgb(15 23 42 / 0.2)" }, { stroke: "#0062cc" }, 1.5, 0.3)} />
      <text x="302" y="131" textAnchor="middle" className="fill-tinta" fontSize="14">Jugar</text>

      <motion.path d="M112 224C150 190 210 150 262 128" fill="none" stroke="#0a84ff" strokeWidth="2" strokeLinecap="round" {...a({ pathLength: 0, opacity: 0 }, { pathLength: 1, opacity: 0.9 }, 0.4, 1.0)} />
      <motion.circle cx="262" cy="128" r="4" fill="#0a84ff" {...a({ opacity: 0 }, { opacity: 1 }, 1.3, 0.2)} />

      <g transform="rotate(-24 112 270)">
        <rect x="82" y="214" width="60" height="112" rx="12" fill={CUERPO} stroke={LINEA} strokeWidth="1.5" />
        <rect x="90" y="224" width="44" height="64" rx="6" fill={CRISTAL} />
        <circle cx="112" cy="306" r="5" fill="#cdd5e3" stroke={LINEA} />
        <circle cx="112" cy="250" r="8" fill="none" stroke="rgb(15 23 42 / 0.3)" />
      </g>
      <text x="180" y="320" className="fill-tenue" fontSize="13">celular como mando</text>
    </Lienzo>
  );
}

function Esquinas({ x, y, l = 64 }: { x: number; y: number; l?: number }) {
  const c = 14;
  return (
    <path
      d={`M${x} ${y + c}V${y}H${x + c}M${x + l - c} ${y}H${x + l}V${y + c}M${x + l} ${y + l - c}V${y + l}H${x + l - c}M${x + c} ${y + l}H${x}V${y + l - c}`}
      fill="none"
      stroke="#0062cc"
      strokeWidth="2"
      strokeLinecap="round"
    />
  );
}

/** 4. Pelotas de ping-pong: la webcam las sigue con recuadros. */
function Pelotas({ activa }: Props) {
  const a = useAnim(activa);
  return (
    <Lienzo etiqueta="La webcam del PC sigue dos pelotas de ping-pong, una verde y una roja, con recuadros de seguimiento">
      <rect x="28" y="36" width="344" height="236" rx="14" fill="#dde6f3" stroke={LINEA} strokeWidth="1.5" />
      <text x="44" y="62" className="fill-tenue" fontSize="13">webcam del PC</text>

      <motion.g {...a({ x: 34, y: -16 }, { x: 0, y: 0 }, 0.2, 1.4)}>
        <circle cx="130" cy="156" r="22" fill="#3fa66a" />
        <ellipse cx="122" cy="148" rx="8" ry="5" fill="#fff" opacity="0.35" transform="rotate(-30 122 148)" />
        <motion.g {...a({ opacity: 0 }, { opacity: 1 }, 0.8, 0.3)}>
          <Esquinas x={98} y={124} />
          <text x="130" y="214" textAnchor="middle" className="fill-suave" fontSize="13">mano izquierda</text>
        </motion.g>
      </motion.g>

      <motion.g {...a({ x: -40, y: 22 }, { x: 0, y: 0 }, 0.4, 1.4)}>
        <circle cx="270" cy="128" r="22" fill="#e0484e" />
        <ellipse cx="262" cy="120" rx="8" ry="5" fill="#fff" opacity="0.35" transform="rotate(-30 262 120)" />
        <motion.g {...a({ opacity: 0 }, { opacity: 1 }, 1.0, 0.3)}>
          <Esquinas x={238} y={96} />
          <text x="270" y="186" textAnchor="middle" className="fill-suave" fontSize="13">mano derecha</text>
        </motion.g>
      </motion.g>

      <text x="28" y="308" className="fill-tenue" fontSize="14">La cámara da la posición, el celular da el giro</text>
    </Lienzo>
  );
}

/** 5. SteamVR en tu PC: los juegos corren en el PC, el celular muestra la imagen. */
function SteamVR({ activa }: Props) {
  const a = useAnim(activa);
  const tiles = ["#1f4f4c", "#5a2327", "#1f2547"];
  return (
    <Lienzo etiqueta="SteamVR corre en el PC y el celular muestra la imagen">
      <g fill="none" stroke={LINEA} strokeWidth="1.5">
        <rect x="28" y="40" width="244" height="172" rx="12" fill="#ffffff" />
        <path d="M150 212v28M118 240h64" />
        <rect x="318" y="100" width="48" height="88" rx="10" fill={CUERPO} />
      </g>
      <text x="46" y="68" className="fill-suave" fontSize="14">SteamVR</text>
      {tiles.map((c, i) => (
        <motion.rect key={c} x={46 + i * 74} y="84" width="60" height="70" rx="8" fill={c} {...a({ opacity: 0, y: 6 }, { opacity: 1, y: 0 }, 0.2 + i * 0.12, 0.4)} />
      ))}
      <motion.g {...a({ opacity: 0 }, { opacity: 1 }, 0.9, 0.4)}>
        <circle cx="52" cy="186" r="4" fill="#0a84ff" />
        <text x="64" y="191" className="fill-suave" fontSize="14">Conectado a SteamVR</text>
      </motion.g>
      <motion.path d="M276 144H314" fill="none" stroke="rgb(15 23 42 / 0.45)" strokeWidth="1.5" strokeLinecap="round" {...a({ pathLength: 0 }, { pathLength: 1 }, 1.2, 0.4)} />
      <g className="fill-tenue" fontSize="13" textAnchor="middle">
        <text x="150" y="268">PC</text>
        <text x="342" y="212">celular</text>
      </g>
      <text x="28" y="312" className="fill-tenue" fontSize="14">El PC corre el juego, el celular muestra la imagen</text>
    </Lienzo>
  );
}

export const escenas: ComponentType<Props>[] = [SeisGrados, Latencia, Mandos, Pelotas, SteamVR];
