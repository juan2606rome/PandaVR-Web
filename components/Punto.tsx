/** El punto azul: la firma del sitio. Solo en estados "listo" y viñetas. */
export default function Punto({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`inline-block size-2 shrink-0 rounded-full bg-acento ${className}`} />;
}
