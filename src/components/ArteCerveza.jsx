import { useEffect, useRef, useState } from 'react';
import { media } from '../data/restaurant.js';
import useMediaQuery from '../hooks/useMediaQuery.js';

/*
  «El arte de tirar una cerveza fresca»: texto a la izquierda y vídeo a la derecha (en móvil, uno debajo del otro).
  Vídeo 1080p H.264 de 10 s y 1,9 MB, sin pista de audio, preparado para empezar a reproducirse mientras descarga.
  - No descarga nada hasta acercarse a la pantalla (preload="none" + póster).
  - Al verse arranca en bucle y se pausa al salir. Controles nativos accesibles para pausar o ver a pantalla completa.
  - Si la persona lo pausa, no se vuelve a reanudar solo. Con prefers-reduced-motion no arranca solo.
*/
export default function ArteCerveza() {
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
      { threshold: 0.5 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduceMotion, userPaused]);

  return (
    <section className="section cerveza" id="cerveza" aria-labelledby="cerveza-title">
      <div className="wrap cerveza-grid">
        <div className="cerveza-copy">
          <span className="eyebrow">Cervezas bien tiradas</span>
          <h2 id="cerveza-title">El arte de tirar una cerveza fresca</h2>
          <p className="lead">Cada cerveza tiene su arte: elegir el punto, servir con calma y dejar que la espuma corone el momento.</p>
          <p>En Entre Cáceres y Badajoz, la historia se cuenta alrededor de una buena cerveza.</p>
          <p>Ven a brindar, compartir y saborear ese instante que siempre invita a quedarse un poco más.</p>
        </div>
        <figure className="cerveza-video">
          <video
            ref={ref}
            src={media('arte-cerveza-1080.mp4')}
            poster={media('arte-cerveza-poster.jpg')}
            muted
            loop
            playsInline
            controls
            controlsList="nodownload noremoteplayback"
            disablePictureInPicture
            preload="none"
            width="1920"
            height="1080"
            aria-label="Vídeo: un camarero tira una caña de cerveza"
            aria-describedby="cerveza-video-desc"
            onPause={() => {
              // Pausa automática al salir de pantalla: no cuenta. Pausa pedida por la persona: no lo reanudamos solos.
              if (autoPausing.current) autoPausing.current = false;
              else setUserPaused(true);
            }}
            onPlay={() => setUserPaused(false)}
          >
            Tu navegador no puede reproducir este vídeo.
          </video>
          <figcaption id="cerveza-video-desc">
            Vídeo sin sonido: el grifo llena el vaso de cerveza dorada hasta que la espuma lo corona.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
