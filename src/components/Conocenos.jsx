import { restaurant } from '../data/restaurant.js';

export default function Conocenos() {
  const { street, city, phoneHref, phoneLabel, hours, maps } = restaurant;
  return (
    <section className="section conocenos" id="conocenos" aria-labelledby="conocenos-title">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <span className="eyebrow">Conócenos · Ven a visitarnos</span>
          <h2 id="conocenos-title">Nos vemos en Manuel Becerra.</h2>
          <div className="contact-info">
            <div>
              <b>Dirección</b>
              {street}
              <br />
              {city}
            </div>
            <div>
              <b>Teléfono</b>
              <a href={phoneHref}>{phoneLabel}</a>
            </div>
            <div>
              <b>Horario</b>
              {hours ?? 'Pendiente de confirmación'}
            </div>
          </div>
          <div className="actions">
            <a className="btn" href={maps.directions} target="_blank" rel="noopener noreferrer">
              Cómo llegar ↗
            </a>
            <a className="btn outline" href={maps.open} target="_blank" rel="noopener noreferrer">
              Abrir en Google Maps ↗
            </a>
          </div>
        </div>
        <figure className="map-frame">
          <iframe
            title={`Mapa de Google con la ubicación de Entre Cáceres y Badajoz: ${street}, ${city}`}
            src={maps.embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <figcaption>
            {street}, {city} ·{' '}
            <a href={maps.open} target="_blank" rel="noopener noreferrer">
              Ver mapa más grande
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
