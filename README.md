# Entre Cáceres y Badajoz — prototipo 02 (React + Vite)

Web privada de demostración para validar con Rocío. **No publicar todavía.**

## Arrancar el proyecto

Requisitos: Node.js 20 o superior.

```bash
npm install        # instala dependencias (solo la primera vez)
npm run dev        # servidor de desarrollo → http://localhost:5173
npm run build      # genera la versión final en /dist
npm run preview    # sirve /dist en local para revisarla
```

`/dist` es estático: se puede subir a cualquier hosting (Cloudflare Pages, Netlify…). `base: './'` en `vite.config.js` permite servirlo desde una subcarpeta.

## Estructura

```
index.html                  Entrada de Vite (noindex mientras sea prototipo)
public/favicon.svg
src/
  main.jsx                  Monta React e importa los estilos
  App.jsx                   Orden de las secciones
  data/
    menu.js                 Transcripción de la carta (precios y alérgenos)
    restaurant.js           Dirección, teléfono, enlaces y mapa de Google Maps, navegación
  components/
    DemoBanner, Header      Aviso de prototipo y navegación (menú móvil)
    Hero                    Portada / landing
    TabernaDiorama          Pieza 3D central (CSS 3D + SVG, sin librerías)
    Strip                   Franja bajo la portada
    Historia                «Nuestra historia» + «Un rincón de Extremadura en Madrid»
    Favoritos, Carta        Platos destacados y carta con filtros y alérgenos
    Ambiente, Reservas      Huecos para fotos y formulario de demostración (no envía nada)
    Conocenos               Datos de contacto + Google Maps insertado
    Footer
    illustrations/          Barril y platos ilustrados del prototipo 01
  styles/
    base.css                Paleta verde/marfil, tipografía, botones
    header.css · hero.css · sections.css
legacy/prototipo-01-html/   Versión anterior en HTML/CSS/JS, sin tocar
```

## Notas

- **Landing 3D**: el diorama son capas SVG a distintas profundidades. Sigue al ratón en escritorio, se inclina con el scroll y se balancea solo en móviles. Con «reducir movimiento» activado queda estático.
- **Google Maps**: mapa insertado sin clave de API (`maps.embed` en `src/data/restaurant.js`), más botones «Cómo llegar» y «Abrir en Google Maps». El iframe carga contenido y cookies de Google: antes de publicar, valorar el aviso de cookies o una carga tras consentimiento.
- La carta sin códigos de alérgenos no implica ausencia de alérgenos.
- La versión de demostración no envía datos ni gestiona reservas reales. No hay analítica.

## Pendiente de confirmar

Fotos y logo, historia definitiva y fechas, horario, número de WhatsApp, revisión de alérgenos y categorías de la carta, código postal (Google Maps muestra 28001; la web usa 28006), textos legales, aviso de cookies por el mapa y publicación.
