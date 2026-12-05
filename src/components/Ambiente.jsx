import { useEffect, useRef, useState } from 'react';
import { media } from '../data/restaurant.js';
import useMediaQuery from '../hooks/useMediaQuery.js';

const fotos = [
  {
    name: 'ambiente-local',
    caption: 'La barra',
    alt: 'Barra y salón de Entre Cáceres y Badajoz con clientes de pie, faroles en las paredes y carteles de toros.',
    w: 640,
    h: 480,
  },
  {
    name: 'ambiente-terraza',
    caption: 'La terraza',
    alt: 'Terraza en la acera por la noche, con clientes en mesas altas bajo los árboles y el letrero del bar iluminado.',
    w: 640,
    h: 853,
  },
];

/*
  Vídeo destacado de la tirada de cerveza:
  - No descarga nada hasta acercarse a la pantalla (preload="none" + IntersectionObserver).
  - Al verse arranca en silencio y se pausa al salir; los controles nativos permiten activar el sonido.
  - Con prefers-reduced-motion no arranca solo.
  - El vídeo no tiene diálogos (solo sonido ambiente del bar), así que no necesita subtítulos; se describe en el pie.
*/
function VideoCerveza() {
  const ref = useRef(null);
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [userPaused, setUserPaused] = useState(false);
  const autoPausing = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduceMotion || userPaused) return undefined;
    video.muted = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else if (!video.paused) {
          autoPausing.current = true;
          video.pause();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduceMotion, userPaused]);

  return (
    <figure className="ambiente-item ambiente-video">
      <video
        ref={ref}
        src={media('tirada-cerveza-720.mp4')}
        poster={media('tirada-cerveza-poster.jpg')}
        muted
        loop
        playsInline
        controls
        preload="none"
        width="720"
        height="1280"
        aria-describedby="video-cerveza-desc"
        onPause={() => {
          // Pausa automática al salir de pantalla: no cuenta. Pausa pedida por la persona: dejamos de reanudarlo solos.
          if (autoPausing.current) autoPausing.current = false;
          else setUserPaused(true);
        }}
        onPlay={() => setUserPaused(false)}
      >
        Tu navegador no puede reproducir este vídeo.
      </video>
      <figcaption id="video-cerveza-desc">
        <b>Cervezas bien tiradas</b>
        Vídeo sin diálogos: un camarero tira una caña en la barra, con la espuma cayendo en el vaso.
      </figcaption>
    </figure>
  );
}

export default function Ambiente() {
  return (
    <section className="section ambiente" id="ambiente" aria-labelledby="ambiente-title">
      <div className="wrap">
        <span className="eyebrow">El ambiente</span>
        <h2 id="ambiente-title">Los buenos momentos tienen un lugar.</h2>
        <div className="ambiente-grid">
          <VideoCerveza />
          {fotos.map(({ name, caption, alt, w, h }) => (
            <figure className={`ambiente-item ${name}`} key={name}>
              <img
                src={media(`${name}-640.jpg`)}
                srcSet={`${media(`${name}-640.jpg`)} 640w, ${media(`${name}-1280.jpg`)} 1280w`}
                sizes="(max-width: 850px) 100vw, 600px"
                width={w}
                height={h}
                loading="lazy"
                decoding="async"
                alt={alt}
              />
              <figcaption>
                <b>{caption}</b>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
