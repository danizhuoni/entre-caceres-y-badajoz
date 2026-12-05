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
    restaurant.js           Dirección, teléfono, WhatsApp de reservas, horario, mapa, navegación
  hooks/useMediaQuery.js
  components/
    Header                  Navegación (menú móvil)
    Hero                    Portada con vídeo (versión vertical en móvil)
    Strip                   Franja bajo la portada
    Historia                «Nuestra historia» con dos fotos
    Favoritos               «El sabor de compartir»: cinco platos con foto y precio de la carta
    Carta                   Carta con filtros, alérgenos y avisos
    Ambiente                Vídeo de la tirada de cerveza y fotos del local y la terraza
    Reservas                Formulario que abre WhatsApp con la solicitud escrita
    Conocenos               Contacto, horario y Google Maps insertado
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
  - `tirada-cerveza-720.mp4` (9:16, con el sonido ambiente original, ≈2,5 MB).
  - Pósters `*-poster*.jpg`: fotograma fijo para la carga inicial y como respaldo.

Si se cambia un vídeo, hay que volver a exportarlo a MP4 H.264 con un tamaño parecido; un .MOV de 4K pesa demasiado para la web.

## Reservas

El formulario no envía nada a ningún servidor: valida los datos, abre WhatsApp (`wa.me` en móvil y WhatsApp Web en escritorio) con el mensaje escrito para el número +34 667 92 30 01 e indica al cliente que debe pulsar «Enviar» y que la reserva no está confirmada hasta que el restaurante responda. El número y el horario se cambian en `src/data/restaurant.js`.

## Notas

- La carta sin códigos de alérgenos no implica ausencia de alérgenos.
- El mapa de Google Maps carga contenido de Google en la página.
