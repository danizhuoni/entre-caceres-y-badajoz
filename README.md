# Entre Cáceres y Badajoz (React + Vite)

Web de Entre Cáceres y Badajoz, tapas y raciones extremeñas en Calle de Don Ramón de la Cruz, 109 (Madrid).
Publicada en GitHub Pages: https://danizhuoni.github.io/entre-caceres-y-badajoz/

## Arrancar el proyecto

Requisitos: Node.js 20 o superior.

```bash
npm install        # instala dependencias (solo la primera vez)
npm run dev        # servidor de desarrollo → http://localhost:5173
npm run build      # genera la versión final en /dist
npm run preview    # sirve /dist en local para revisarla
```

Cada `git push` a `main` publica la web automáticamente (`.github/workflows/pages.yml`).

## Estructura

```
index.html                  Entrada de Vite: título y metadatos
public/
  favicon.svg
  media/                    Fotos y vídeos optimizados para la web
src/
  main.jsx · App.jsx        Arranque y orden de las secciones
  data/
    menu.js                 Carta (precios, alérgenos) y avisos por categoría (p. ej. Molletes)
    restaurant.js           Dirección, teléfono, WhatsApp de reservas, horario por días, mapa, navegación
  hooks/useMediaQuery.js
  components/
    Icon                    Iconos SVG comunes (mismo trazo y tamaño en móvil y escritorio)
    Header                  Navegación (menú móvil)
    Hero                    Portada con vídeo (versión vertical en móvil)
    Strip                   Franja bajo la portada
    Historia                «Nuestra historia» con dos fotos grandes
    Favoritos               «El sabor de compartir»: cinco platos con foto y su categoría de la carta (sin precios)
    Carta                   Carta con filtros, precios, alérgenos y avisos
    ArteCerveza             «El arte de tirar una cerveza fresca»: texto y vídeo
    Reservas                Formulario que abre WhatsApp (wa.me) con la solicitud escrita
    Conocenos               Contacto, horario día a día y Google Maps insertado
    Footer
  styles/                   base · header · hero · sections
legacy/prototipo-01-html/   Primera versión en HTML/CSS/JS (no se publica)
```

## Fotos y vídeos

Los originales están en `fotos y videos/` (fuera de git por su tamaño). Las versiones web de `public/media/` se generaron así:
- **Fotos**: rotación EXIF aplicada, metadatos (incluida ubicación) eliminados, JPEG en 640 y 1280 px de ancho.
- **Vídeos**: H.264 sin metadatos, «faststart» para empezar a reproducirse antes.
  - `landing-720.mp4` (16:9, sin audio, ≈3,3 MB) para pantallas horizontales.
  - `landing-movil.mp4` (recorte vertical 9:16, sin audio, ≈1,6 MB) para móviles.
  - `arte-cerveza-1080.mp4` (16:9, sin audio, ≈1,9 MB): copia directa de `endingtiradacerveza.mp4`, que ya venía en H.264 y preparado para streaming.
  - Pósters `*-poster*.jpg`: fotograma fijo para la carga inicial y como respaldo.

Si se cambia un vídeo, hay que volver a exportarlo a MP4 H.264 con un tamaño parecido; un .MOV de 4K pesa demasiado para la web.

## Reservas

Mismo funcionamiento que la web de Tendido 11: el formulario no envía nada a ningún servidor.
1. Valida los datos (si falta algo muestra un resumen de errores y no abre WhatsApp).
2. Abre un enlace normal `https://wa.me/34667923001?text=…` con la solicitud escrita. En el móvil abre la app; en el ordenador, WhatsApp ofrece continuar en la app o en WhatsApp Web.
3. Indica al cliente que debe pulsar «Enviar» y que la reserva no está confirmada hasta que el restaurante responda.

No es la API oficial de WhatsApp Business: no hay servidor, cuenta de empresa, tokens ni credenciales. El número y el horario se cambian en `src/data/restaurant.js`.

## Notas

- La carta sin códigos de alérgenos no implica ausencia de alérgenos.
- El mapa de Google Maps carga contenido de Google en la página.

## SEO

- `npm run build` genera la web y después la **prerenderiza** (`src/entry-server.jsx` + `scripts/prerender.mjs`): `dist/index.html` lleva ya todo el texto de la página, así Google y las redes lo leen sin ejecutar JavaScript. En el navegador React lo hidrata (`hydrateRoot`).
- Datos estructurados schema.org `Restaurant` (dirección, teléfono, horario, carta con precios) en `src/seo.js`, generados desde `src/data/restaurant.js` y `src/data/menu.js`.
- Título, descripción, URL canónica y vista previa para redes (`public/media/og-image.jpg`) en `index.html`; `public/sitemap.xml` para Google Search Console.
- Si se pasa a un dominio propio, cambiar la URL en `src/seo.js`, `index.html` y `public/sitemap.xml`.
