"use client";

import { useEffect, useRef } from "react";

/**
 * Aparece (desde abajo, arriba, un lado o con escala) al entrar en pantalla (una sola vez). La clase que oculta se añade desde JS,
 * así que sin JS el contenido se ve. Lo que ya está en pantalla al cargar no se anima (evita parpadeos).
 */
export default function Revelar({
  children,
  retraso = 0,
  desde = "abajo",
  className = "",
}: {
  children: React.ReactNode;
  retraso?: number;
  desde?: "abajo" | "arriba" | "izquierda" | "derecha" | "escala";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight * 0.9) return;
    el.classList.add("revelar", `revelar-${desde}`);
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.classList.add("revelar-visto");
        obs.disconnect();
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [desde]);

  return (
    <div ref={ref} className={className} style={retraso ? { transitionDelay: `${retraso * 1000}ms` } : undefined}>
      {children}
    </div>
  );
}
