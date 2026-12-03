/**
 * Transición ondulada entre una sección clara y una oscura (estática).
 * "entra": la ola es el borde superior de la sección oscura; "sale": el borde inferior.
 * El color coincide con el extremo del degradado `.fondo-oscuro`; el solapamiento de 1px evita costuras.
 */
export default function Ola({ sentido }: { sentido: "entra" | "sale" }) {
  const entra = sentido === "entra";
  const color = entra ? "#1e3557" : "#0e1a2e";
  return (
    <div aria-hidden="true" className={`pointer-events-none relative z-10 h-16 md:h-24 ${entra ? "-mb-px" : "-mt-px"}`}>
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className={`absolute inset-0 block size-full overflow-visible ${entra ? "" : "-scale-y-100"}`}
        fill={color}
      >
        <path opacity="0.3" d="M0 30C220 70 420 84 640 52C860 20 1080 8 1260 30C1350 42 1410 52 1440 48V98H0Z" />
        <path d="M0 54C180 18 360 12 560 40C760 68 940 92 1140 66C1280 48 1380 30 1440 24V98H0Z" />
      </svg>
    </div>
  );
}
