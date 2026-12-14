import { useEffect, useRef, useState } from 'react';
import { media } from '../data/restaurant.js';
import useMediaQuery from '../hooks/useMediaQuery.js';
import Icon from './Icon.jsx';

/*
  Portada con el vídeo del local a pantalla completa.
  - Pantallas verticales (móvil): versión recortada 9:16 (más ligera y mejor encuadrada).
  - Pantallas horizontales: versión 16:9 a 1080p. Ambas sin pista de audio y con las caras pixeladas.
  - Sin sonido, en bucle y automático (playsInline para iOS). Botón para pausarlo.
  - prefers-reduced-motion: no arranca solo; se ve el fotograma fijo y se puede reproducir a mano.
  - Si el vídeo no se puede reproducir, queda la imagen fija de respaldo (primer fotograma del mismo vídeo pixelado).
*/
export default function Hero() {
  const vertical = useMediaQuery('(max-aspect-ratio: 4/5)');
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  // El vídeo solo se monta en el navegador: el HTML prerenderizado lleva la imagen fija,
  // y así el móvil no empieza a descargar la versión horizontal antes de saber su orientación.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const poster = media(vertical ? 'landing-caras-pixeladas-poster-movil.jpg' : 'landing-caras-pixeladas-poster.jpg');
  const src = media(vertical ? 'landing-caras-pixeladas-movil.mp4' : 'landing-caras-pixeladas-1080.mp4');

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // React no escribe el atributo "muted": se fija aquí para que el autoplay funcione en iOS/Safari.
    video.muted = true;
    video.defaultMuted = true;
    if (reduceMotion) {
      video.pause();
      return;
    }
    video.play().catch(() => setPlaying(false));
  }, [src, reduceMotion]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <picture>
          <source media="(max-aspect-ratio: 4/5)" srcSet={media('landing-caras-pixeladas-poster-movil.jpg')} />
          <img className="hero-fallback" src={media('landing-caras-pixeladas-poster.jpg')} alt="" fetchPriority="high" />
        </picture>
        {mounted && !failed && (
          <video
            key={src}
            ref={videoRef}
            className="hero-video"
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            autoPlay={!reduceMotion}
            preload={reduceMotion ? 'none' : 'auto'}
            disablePictureInPicture
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={() => setFailed(true)}
          />
        )}
        <div className="hero-shade" />
      </div>

      <div className="wrap hero-inner">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow">Tapas &amp; raciones · Raíces extremeñas</span>
          <h1 id="hero-title">
            Entre <em>Cáceres</em>
            <br />y <em>Badajoz</em>
          </h1>
          <p>Un pedacito de Extremadura en el corazón de Madrid. Don Ramón de la Cruz, 109.</p>
          <div className="actions">
            <a className="btn light" href="#carta">
              Descubrir la carta <Icon name="arrowRight" />
            </a>
            <a className="btn outline" href="#reservas">
              Reservar mesa
            </a>
          </div>
        </div>
      </div>

      {mounted && !failed && (
        <button type="button" className="hero-toggle" onClick={toggle} aria-label={playing ? 'Pausar el vídeo de portada' : 'Reproducir el vídeo de portada'}>
          <Icon name={playing ? 'pause' : 'play'} />
          {playing ? 'Pausar' : 'Reproducir'}
        </button>
      )}

      <a href="#historia" className="scroll-cue">
        <span>Nuestra historia</span>
        <Icon name="arrowDown" className="scroll-icon" />
      </a>
    </section>
  );
}
