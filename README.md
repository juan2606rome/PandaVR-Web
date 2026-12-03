# PandaVR — Sitio web

Sitio oficial de **PandaVR**: convierte tu celular en un visor VR para SteamVR desde tu PC, con mandos hechos con el celular y pelotas de ping‑pong.

Aquí la gente conoce el producto, crea su cuenta, compra Premium y descarga la app para Windows y Android.

## Stack
- [Next.js](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS
- [Motion](https://motion.dev) para las animaciones
- Supabase (cuentas y base de datos), Wompi y PayPal (pagos), Netlify (hosting)

## Empezar
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # compilación de producción
npm run lint
```
Copia `.env.example` a `.env.local`. Sin variables el sitio compila y las cuentas muestran "Cuentas no disponibles todavía".

## Estructura
| Ruta | Qué hay |
|---|---|
| `app/` | Páginas: inicio, precios, descargar, iniciar sesión, registro, cuenta, términos, privacidad, blog |
| `app/auth/dispositivo` + `app/api/auth/dispositivo` | Inicio de sesión desde la app de PC o del celular (código de dispositivo) |
| `components/` | Barra, logo, secciones de la portada y escenas animadas |
| `lib/datos.ts` | **Textos editables**: planes, precios, pasos, funciones, FAQ, enlaces de descarga |
| `lib/auth.ts`, `lib/supabase*.ts`, `lib/pase.ts`, `lib/pagos.ts` | Cuentas (Supabase), pase de licencia firmado y pagos |
| `supabase/migrations/` | Esquema SQL de cuentas, licencias, dispositivos y pagos |

## Estado
- Portada y páginas listas.
- Cuentas, pagos y pase de licencia implementados; hace falta configurar los servicios (sección siguiente). Las descargas siguen sin binarios publicados.
- El logo vive en `components/Logo.tsx` (SVG en línea); los archivos de marca están en `public/marca/`.
- Los textos legales son un borrador y hay que revisarlos antes de vender.

## Configuración de servicios
Diseño completo: `Cerebro/01-Arquitectura/Cuentas-y-licencia.md`.
1. **Supabase**: crea el proyecto, ejecuta `supabase/migrations/0001_cuentas.sql`, activa el proveedor Google y configura SMTP. En Authentication > URL configuration añade `<SITIO>/auth/callback` como redirect. Copia URL, anon key y service role key al entorno.
2. **Claves del pase**: `node scripts/generar-claves-pase.mjs`. Pega el PEM en `PANDAVR_PASE_CLAVE_PRIVADA` y la clave pública en `pandavr/licencia.py` (`CLAVES_PUBLICAS`).
3. **Wompi** (COP): llave pública, secreto de integridad y secreto de eventos. URL de eventos: `<SITIO>/api/pagos/wompi/webhook`.
4. **PayPal** (USD): app REST con client id y secret (`PAYPAL_ENTORNO=sandbox` primero) y un webhook a `<SITIO>/api/pagos/paypal/webhook` con el evento `PAYMENT.CAPTURE.COMPLETED`; su id va en `PAYPAL_WEBHOOK_ID`.
5. **Netlify**: conecta el repositorio (`netlify.toml` ya define el build) y pon todas las variables de `.env.example`, con `NEXT_PUBLIC_SITIO_URL` igual a la URL pública.

## Accesibilidad
Respeta `prefers-reduced-motion`, se puede navegar con teclado, tiene foco visible y el contraste cumple AA.

---
© 2026 PandaVR. Todos los derechos reservados.
