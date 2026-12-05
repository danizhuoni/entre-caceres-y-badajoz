import { restaurant } from '../data/restaurant.js';
import Icon from './Icon.jsx';

export default function Conocenos() {
  const { street, city, phoneHref, phoneLabel, schedule, maps } = restaurant;
  return (
    <section className="section conocenos" id="conocenos" aria-labelledby="conocenos-title">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <span className="eyebrow">Conócenos · Ven a visitarnos</span>
          <h2 id="conocenos-title">Nos vemos en Manuel Becerra.</h2>
          <div className="contact-info">
            <div className="contact-row">
              <Icon name="pin" className="contact-icon" />
              <div>
                <b>Dirección</b>
                {street}
                <br />
                {city}
              </div>
            </div>
            <div className="contact-row">
              <Icon name="phone" className="contact-icon" />
              <div>
                <b>Teléfono</b>
                <a href={phoneHref}>{phoneLabel}</a>
              </div>
            </div>
            <div className="contact-row">
              <Icon name="clock" className="contact-icon" />
              <div className="hours">
                <b id="horario-title">Horario</b>
                <dl className="hours-list" aria-labelledby="horario-title">
                  {schedule.map(({ day, hours }) => (
                    <div key={day}>
                      <dt>{day}</dt>
                      <dd>{hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
          <div className="actions">
            <a className="btn" href={maps.directions} target="_blank" rel="noopener noreferrer">
              Cómo llegar <Icon name="external" />
            </a>
            <a className="btn outline" href={maps.open} target="_blank" rel="noopener noreferrer">
              Abrir en Google Maps <Icon name="external" />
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
