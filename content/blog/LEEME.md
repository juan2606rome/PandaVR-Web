# Cómo escribir una entrada del blog

Este archivo no se publica. Solo se publican los archivos `<slug>.<es|en>.md`.

1. Crea `content/blog/<slug>.es.md` y `content/blog/<slug>.en.md` (el slug es la URL: minúsculas, números y guiones).
   Si falta la versión del idioma del visitante, se muestra la otra.
2. Empieza cada archivo con este encabezado:

   ```
   ---
   titulo: "Título de la entrada"
   fecha: "2026-12-04"
   resumen: "Una o dos frases para la lista y los buscadores."
   portada: "/imagen.png"   # opcional, ruta dentro de /public
   ---
   ```

3. Escribe el contenido en Markdown (títulos `##`, listas, enlaces, imágenes de `/public`). El HTML crudo se muestra como texto.
4. Se ordenan por `fecha` (la más reciente primero). Al compilar el sitio aparecen en `/blog`.
