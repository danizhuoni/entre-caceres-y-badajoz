import { useEffect, useRef, useState } from 'react';
import { media } from '../data/restaurant.js';
import useMediaQuery from '../hooks/useMediaQuery.js';
import Icon from './Icon.jsx';

/*
  «El arte de tirar una cerveza fresca», a modo de final de película:
  - El vídeo ocupa toda la sección como fondo (sin sonido: el archivo no tiene pista de audio).
  - Al entrar en pantalla: aparecen las barras de cine, el título se revela línea a línea
    y los tres párrafos van apareciendo como créditos.
  - Barra inferior con la línea de «créditos», botón de pausa/reproducción y progreso del vídeo.
  - Solo se descarga al acercarse (preload="none" + póster) y se pausa al salir de pantalla.
  - Si la persona lo pausa, no se vuelve a reanudar solo. Con prefers-reduced-motion no arranca
    solo y el texto aparece sin animación. Si el vídeo falla, queda el póster como fondo.
*/
export default function ArteCerveza() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const progressRef = useRef(null);
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [inView, setInView] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const visible = useRef(false);

  // Entrada en pantalla: revela el texto (una sola vez) y reproduce o pausa el vídeo.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        if (entry.isIntersecting) setInView(true);
        const video = videoRef.current;
        if (!video) return;
        if (entry.isIntersecting && !reduceMotion && !userPaused) {
          video.muted = true;
          video.play().catch(() => {});
        } else if (!entry.isIntersecting && !video.paused) {
          video.pause();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(section);
    return () => io.disconnect();
  }, [reduceMotion, userPaused]);

  // Progreso del vídeo en la barra inferior (sin volver a pintar React en cada fotograma).
  useEffect(() => {
    const video = videoRef.current;
    const bar = progressRef.current;
    if (!video || !bar) return undefined;
    const onTime = () => {
      if (video.duration) bar.style.transform = `scaleX(${video.currentTime / video.duration})`;
    };
    video.addEventListener('timeupdate', onTime);
    return () => video.removeEventListener('timeupdate', onTime);
  }, [failed]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      video.muted = true;
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  return (
    <section ref={sectionRef} className={`cerveza${inView ? ' is-in' : ''}`} id="cerveza" aria-labelledby="cerveza-title">
      <div className="cerveza-media" aria-hidden="true">
        <img className="cerveza-poster" src={media('arte-cerveza-poster.jpg')} alt="" loading="lazy" decoding="async" />
        {!failed && (
          <video
            ref={videoRef}
            className="cerveza-bg"
            src={media('arte-cerveza-1080.mp4')}
            poster={media('arte-cerveza-poster.jpg')}
            muted
            loop
            playsInline
            preload="none"
            disablePictureInPicture
            disableRemotePlayback
            tabIndex={-1}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={() => setFailed(true)}
          />
        )}
        <div className="cerveza-shade" />
      </div>
      <div className="cerveza-bar cerveza-bar--top" aria-hidden="true" />

      <div className="wrap cerveza-inner">
        <div className="cerveza-copy">
          <span className="eyebrow cerveza-eyebrow">
            <i aria-hidden="true" />
            Cervezas bien tiradas
          </span>
          <h2 id="cerveza-title" className="cerveza-title">
            <span className="line">
              <span>El arte de tirar</span>
            </span>{' '}
            <span className="line">
              <span>una cerveza</span>
            </span>{' '}
            <span className="line">
              <span>
                <em>fresca</em>
              </span>
            </span>
          </h2>
          <div className="cerveza-credits">
            <p className="cerveza-lead" style={{ '--i': 0 }}>
              Cada cerveza tiene su arte: elegir el punto, servir con calma y dejar que la espuma corone el momento.
            </p>
            <p style={{ '--i': 1 }}>En Entre Cáceres y Badajoz, la historia se cuenta alrededor de una buena cerveza.</p>
            <p style={{ '--i': 2 }}>Ven a brindar, compartir y saborear ese instante que siempre invita a quedarse un poco más.</p>
          </div>
          <a className="btn light cerveza-cta" href="#reservas">
            Reservar mesa <Icon name="arrowRight" />
          </a>
        </div>
      </div>

      <div className="cerveza-bar cerveza-bar--bottom">
        <div className="cerveza-progress" aria-hidden="true">
          <span ref={progressRef} />
        </div>
        <div className="wrap cerveza-foot">
          <span className="cerveza-sign">
            Entre Cáceres y Badajoz <span className="cerveza-sign-extra">· Don Ramón de la Cruz, 109 · Madrid</span>
          </span>
          {!failed && (
            <button
              type="button"
              className="cerveza-toggle"
              onClick={toggle}
              aria-label={playing ? 'Pausar el vídeo de la cerveza' : 'Reproducir el vídeo de la cerveza'}
            >
              <Icon name={playing ? 'pause' : 'play'} />
              {playing ? 'Pausar' : 'Reproducir'}
            </button>
          )}
        </div>
      </div>
      <p className="visually-hidden">Vídeo de fondo sin sonido: el grifo llena un vaso de cerveza dorada hasta que la espuma lo corona.</p>
    </section>
  );
}
