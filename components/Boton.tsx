import Link from "next/link";

type Variante = "primario" | "secundario" | "oscuro" | "contorno";

const base =
  "inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50";

const variantes: Record<Variante, string> = {
  // Sobre fondo oscuro: blanco hueso con texto oscuro (como la app de PC)
  primario: "bg-tinta text-noche-950 hover:bg-white active:bg-[#cfd9e6]",
  secundario: "border border-linea text-tinta hover:bg-noche-600",
  // Sobre crema
  oscuro: "bg-tinta-crema text-papel hover:bg-noche-700 active:bg-noche-950",
  contorno: "border border-borde-crema text-tinta-crema hover:bg-crema-2",
};

export function clasesBoton(v: Variante = "primario", extra = "") {
  return `${base} ${variantes[v]} ${extra}`;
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
