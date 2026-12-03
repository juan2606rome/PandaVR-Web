# PandaVR — Sitio web

Sitio oficial de **PandaVR**: convierte tu celular en un visor VR para SteamVR desde tu PC, con mandos hechos con el celular y pelotas de ping‑pong.

Aquí la gente conoce el producto, crea su cuenta, compra Premium y descarga la app para Windows y Android.

## Stack
- [Next.js](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS
- [Motion](https://motion.dev) para las animaciones
- Previsto: Supabase (cuentas y base de datos), Wompi y PayPal (pagos), Netlify (hosting)

## Empezar
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # compilación de producción
npm run lint
```
Copia `.env.example` a `.env.local` cuando se conecten los servicios.

## Estructura
| Ruta | Qué hay |
|---|---|
| `app/` | Páginas: inicio, precios, descargar, iniciar sesión, registro, cuenta, términos, privacidad, blog |
| `app/auth/dispositivo` + `app/api/auth/dispositivo` | Inicio de sesión desde la app de PC o del celular (código de dispositivo) |
| `components/` | Barra, olas, cintas, mascota, secciones de la portada |
| `lib/datos.ts` | **Textos editables**: planes, precios, pasos, funciones, FAQ, enlaces de descarga |
| `lib/auth.ts`, `lib/pagos.ts`, `lib/telemetria.ts` | Esqueletos de cuentas, pagos y telemetría (aún sin servicios reales) |

## Estado
- Portada y páginas listas.
- Cuentas, pagos y descargas funcionan en modo demostración: no están conectados a Supabase, Wompi ni PayPal.
- Logo y mascota son provisionales hasta tener el arte final en SVG.
- Los textos legales son un borrador y hay que revisarlos antes de vender.

## Accesibilidad
Respeta `prefers-reduced-motion`, se puede navegar con teclado, tiene foco visible y el contraste cumple AA.

---
© 2026 PandaVR. Todos los derechos reservados.
