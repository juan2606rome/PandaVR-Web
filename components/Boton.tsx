import Link from "next/link";

type Variante = "primario" | "secundario";
type Tamaño = "md" | "sm";

const base =
  "inline-flex cursor-pointer whitespace-nowrap items-center justify-center gap-2 rounded-full font-medium transition-[background-color,box-shadow,transform] duration-200 ease-salida hover:-translate-y-px active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:hover:translate-y-0";

const tamaños: Record<Tamaño, string> = {
  md: "h-12 px-6",
  sm: "h-10 px-4 text-sm",
};

const variantes: Record<Variante, string> = {
  // Azul sólido con texto blanco (5.8:1) y un brillo suave arriba
  primario: "bg-acento-fuerte text-white shadow-boton hover:bg-[#0057b8]",
  // Vidrio claro con texto casi negro
  secundario: "border border-borde-vidrio bg-vidrio text-tinta shadow-ventana backdrop-blur-md hover:bg-vidrio-fuerte",
};

export function clasesBoton(v: Variante = "primario", extra = "", tam: Tamaño = "md") {
  return `${base} ${tamaños[tam]} ${variantes[v]} ${extra}`;
}

type Props = {
  variante?: Variante;
  href?: string;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className">;

export default function Boton({ variante = "primario", href, className = "", children, ...resto }: Props) {
  const clases = clasesBoton(variante, className);
  if (href) {
    return (
      <Link href={href} className={clases}>
        {children}
      </Link>
    );
  }
  return (
    <button className={clases} {...resto}>
      {children}
    </button>
  );
}
