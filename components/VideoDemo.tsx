/**
 * Hueco de vídeo opcional. Sin `src` no dibuja nada.
 * Para activarlo, pon la ruta del vídeo (p. ej. "/videos/6dof.mp4" en /public) en lib/datos.ts → videos.
 * No se reproduce solo: el visitante usa los controles (respeta prefers-reduced-motion).
 */
export default function VideoDemo({ src, poster, titulo, className = "" }: { src?: string; poster?: string; titulo: string; className?: string }) {
  if (!src) return null;
  return (
    <figure className={className}>
      <video
        className="aspect-video w-full rounded-2xl border border-linea bg-noche-950"
        src={src}
        poster={poster}
        controls
        playsInline
        preload="metadata"
        aria-label={titulo}
      />
      <figcaption className="mt-2 text-sm text-tenue">{titulo}</figcaption>
    </figure>
  );
}
