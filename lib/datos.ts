/**
 * ÚNICO archivo de datos editable del sitio: planes, pasos, funciones,
 * requisitos, preguntas y enlaces de descarga. Todo el texto de marketing
 * que cambia con frecuencia vive aquí. Los valores marcados PLACEHOLDER
 * están por confirmar. Aquí NO va código fuente de la app, solo textos.
 */

export const sitio = {
  nombre: "PandaVR",
  lema: "Tu celular es tu visor VR",
  // PLACEHOLDER: reemplazar por el correo real de soporte/privacidad.
  correoSoporte: "soporte@pandavr.example",
  actualizacionLegal: "diciembre de 2026",
};

export type Plan = {
  id: "gratis" | "premium";
  nombre: string;
  precio: number; // en USD; 0 = gratis
  tipoPago: string;
  resumen: string;
  incluye: string[];
  destacado?: boolean;
};

/** Premium: pago único. COP en centavos para Wompi; USD como texto para PayPal. */
export const PRECIO_COP_CENTAVOS = 1200000;
export const PRECIO_USD = "3.00";

export const planes: Plan[] = [
  {
    id: "gratis",
    nombre: "Gratis",
    precio: 0,
    tipoPago: "sin costo",
    resumen: "Para probar PandaVR y jugar un rato.",
    incluye: [
      "Visor ALVR con preset de calidad y gran angular",
      "1 mando, solo rotación (giro del celular)",
      "Manos con la cámara",
    ],
  },
  {
    id: "premium",
    nombre: "Premium",
    precio: 3,
    tipoPago: "pago único (12.000 COP), sin suscripción",
    resumen: "Seguimiento de posición y todos los módulos.",
    incluye: [
      "Todo lo del plan Gratis",
      "2 mandos",
      "Seguimiento de posición (pelotas de ping-pong y ARCore)",
      "Guardián",
      "Pantallas flotantes",
      "Simulación",
      "Actualizaciones futuras de la app",
    ],
    destacado: true,
  },
];

/** Tabla comparativa Gratis vs Premium. true = incluido, false = no incluido, texto = detalle. */
export const comparacion: { fila: string; gratis: boolean | string; premium: boolean | string }[] = [
  { fila: "Visor ALVR con preset de calidad y gran angular", gratis: true, premium: true },
  { fila: "Manos con la cámara", gratis: true, premium: true },
  { fila: "Mandos", gratis: "1, solo rotación", premium: "2" },
  { fila: "Seguimiento de posición (pelotas de ping-pong y ARCore)", gratis: false, premium: true },
  { fila: "Guardián", gratis: false, premium: true },
  { fila: "Pantallas flotantes", gratis: false, premium: true },
  { fila: "Simulación", gratis: false, premium: true },
  { fila: "Actualizaciones futuras de la app", gratis: false, premium: true },
];

export const pasos = [
  {
    titulo: "Instala en el PC y el celular",
    texto: "El instalador de Windows deja listos SteamVR y ALVR. En el celular instalas la app de Android y heredas tu plan al iniciar sesión.",
  },
  {
    titulo: "Conecta por Wi-Fi",
    texto: "Abre PandaVR en los dos. Se encuentran en tu red y se emparejan con un toque.",
  },
  {
    titulo: "Ponte el visor y entra a SteamVR",
    texto: "Pon el celular en el soporte, toma tus mandos y abre el juego. Tu cabeza y tus manos se mueven en el espacio.",
  },
];

export const funciones = {
  seisDof: {
    titulo: "Seis grados de libertad, solo con tu celular",
    texto:
      "Giras la cabeza y también te desplazas: adelante, atrás, arriba y a los lados. Tu celular sigue su propio movimiento y lo envía al PC.",
  },
  latencia: {
    titulo: "Baja latencia",
    texto: "El video viaja del PC al celular por tu Wi-Fi con ALVR, afinado para que el movimiento responda a tiempo.",
  },
  mandos: {
    titulo: "Mandos con tu celular",
    texto: "Usa otro celular como mando, sin comprar controles.",
  },
  pelotas: {
    titulo: "Pelotas de ping-pong",
    texto:
      "Dos pelotas en tus manos funcionan como mandos. La webcam de tu PC las sigue y tu celular aporta el giro.",
    puntos: [
      "Cada mando tiene su color: la pelota roja es la mano derecha y la verde, la izquierda.",
      "La webcam del PC ve las pelotas y da su posición: izquierda o derecha, arriba o abajo y a qué distancia.",
      "El celular da el giro. Posición de la cámara, giro del celular: juntos forman el mando.",
    ],
  },
  steamvr: {
    titulo: "SteamVR en tu PC",
    texto: "Tus juegos corren en tu PC con SteamVR. El celular solo muestra la imagen y mide el movimiento.",
  },
  privacidad: {
    titulo: "Tus datos, tu decisión",
    texto:
      "La telemetría ayuda a mejorar PandaVR, viene activada y la apagas cuando quieras desde tu cuenta. Nunca enviamos tu video ni lo que ve tu cámara.",
  },
};

export const requisitos = {
  pc: [
    "Windows 10 u 11 de 64 bits",
    "SteamVR instalado (el instalador de PandaVR lo prepara)",
    "Tarjeta gráfica capaz de mover juegos VR",
    "Wi-Fi de 5 GHz, o PC por cable al router",
    "Una cámara si usas mandos con pelotas de ping-pong",
  ],
  celular: [
    "Android 8.0 o superior",
    "Giroscopio y acelerómetro",
    "Cámara trasera",
    "Un soporte para visor, de cartón o plástico",
    "Estar en la misma red Wi-Fi que el PC",
  ],
};

export const faq = [
  {
    p: "¿Qué necesito para empezar?",
    r: "Un PC con Windows y SteamVR, un celular Android y un soporte para visor. PandaVR conecta los dos por Wi-Fi.",
  },
  {
    p: "¿Funciona con mis juegos de SteamVR?",
    r: "Está pensado para juegos de SteamVR. La fluidez depende de tu PC, de tu Wi-Fi y del juego.",
  },
  {
    p: "¿Necesito pelotas especiales para los mandos?",
    r: "Bastan pelotas de ping-pong. Una buena iluminación en la habitación ayuda a que la cámara las siga mejor.",
  },
  {
    p: "¿Funciona en iPhone?",
    r: "Por ahora solo en Android.",
  },
  {
    p: "¿Cuánto cuesta?",
    r: "Hay un plan Gratis con un mando y solo rotación, y un plan Premium de 3 USD (12.000 COP) de pago único. No hay suscripciones.",
  },
  {
    p: "¿Qué datos recogen?",
    r: "Datos técnicos de uso para mejorar la app, como versión, tipo de dispositivo y errores. Puedes desactivarlos desde tu cuenta. El detalle está en la política de privacidad.",
  },
];

/**
 * Enlaces de descarga. null = aún no publicado: la página muestra el botón
 * deshabilitado. Cuando existan los binarios, pon aquí la URL (idealmente
 * URL firmada generada en servidor para usuarios con sesión).
 */
export const descargas = {
  windows: { nombre: "PandaVR para Windows", detalle: "Windows 10 u 11, 64 bits", url: null as string | null },
  android: { nombre: "PandaVR para Android", detalle: "APK, Android 8.0 o superior", url: null as string | null },
};
