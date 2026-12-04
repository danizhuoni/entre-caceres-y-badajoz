import TabernaDiorama from './TabernaDiorama.jsx';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <span>Extremadura</span>
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow">Tapas &amp; raciones · Raíces extremeñas</span>
          <h1 id="hero-title">
            Entre <em>Cáceres</em>
            <br />y <em>Badajoz</em>
          </h1>
          <p>Tapas, raciones y vinos con sabor extremeño en Don Ramón de la Cruz, 109. Madrid.</p>
          <div className="actions">
            <a className="btn light" href="#carta">Descubrir la carta ↗</a>
            <a className="btn outline" href="#reservas">Reservar mesa</a>
          </div>
        </div>
        <div className="hero-visual">
          <TabernaDiorama />
          <span className="art-caption">Ilustración conceptual · Fotografía pendiente</span>
        </div>
      </div>
      <a href="#historia" className="scroll-cue">
        <span>Nuestra historia</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
