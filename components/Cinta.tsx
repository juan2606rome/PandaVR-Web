type Color = "cian" | "crema" | "coral" | "ambar" | "menta";

const colores: Record<Color, string> = {
  cian: "bg-cian text-noche-950",
  crema: "bg-crema text-tinta-crema",
  coral: "bg-coral text-noche-950",
  ambar: "bg-ambar text-noche-950",
  menta: "bg-menta text-noche-950",
};

function Fila({ texto }: { texto: string }) {
  let n = 0;
  return (
    <div className="flex shrink-0 items-center">
      {Array.from({ length: 4 }, (_, k) => (
        <span key={k} className="flex items-center whitespace-nowrap px-6">
          {Array.from(texto).map((c, i) => {
            const idx = n++;
            return (
              <span
                key={i}
                className="cinta-letra"
                style={{ animationDelay: `${idx * -0.14}s` }}
              >
                {c === " " ? " " : c}
              </span>
            );
          })}
          <span className="mx-6 inline-block size-3 rounded-full bg-current opacity-70" />
        </span>
      ))}
    </div>
  );
}

/**
 * Cinta de texto ondulado que se desplaza. Decorativa (aria-hidden).
 * La onda viaja por las letras y toda la cinta avanza; se detiene con prefers-reduced-motion.
 */
export default function Cinta({
  texto,
  color = "cian",
  inclinacion = 0,
  velocidad = 36,
  reversa = false,
  className = "",
}: {
  texto: string;
  color?: Color;
  inclinacion?: number;
  velocidad?: number;
  reversa?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`${colores[color]} overflow-hidden py-3 font-display text-2xl font-semibold leading-none shadow-[0_8px_24px_-12px_rgba(0,0,0,0.5)] md:text-3xl ${className}`}
      style={{ transform: `rotate(${inclinacion}deg)` }}
    >
      <div
        className="cinta-pista flex w-max"
        style={{ ["--vel" as string]: `${velocidad}s`, ["--dir" as string]: reversa ? "reverse" : "normal" }}
      >
        <Fila texto={texto} />
        <Fila texto={texto} />
      </div>
    </div>
  );
}
