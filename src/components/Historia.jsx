import { media } from '../data/restaurant.js';

const fotos = [
  {
    name: 'historia-rincon',
    alt: 'Interior de Entre Cáceres y Badajoz lleno de clientes charlando alrededor de mesas altas hechas con barriles, con carteles taurinos en las paredes.',
  },
  {
    name: 'historia-cerveza',
    alt: 'Un camarero tira una caña de cerveza del grifo, con la espuma cayendo en el vaso junto a la barra.',
  },
];

export default function Historia() {
  return (
    <section id="historia" className="section historia" aria-labelledby="historia-title">
      <div className="wrap historia-grid">
        <header className="historia-head">
          <span className="eyebrow">Nuestra historia</span>
          <h2 id="historia-title">
            Un pedacito de <em>Extremadura</em> en el corazón de Madrid
          </h2>
        </header>
        <div className="historia-fotos">
          {fotos.map(({ name, alt }) => (
            <figure key={name} className={`historia-foto ${name}`}>
              <img
                src={media(`${name}-640.jpg`)}
                srcSet={`${media(`${name}-640.jpg`)} 640w, ${media(`${name}-1280.jpg`)} 1280w`}
                sizes="(max-width: 850px) 80vw, 480px"
                width="640"
                height="853"
                loading="lazy"
                decoding="async"
                alt={alt}
              />
            </figure>
          ))}
        </div>
        <div className="historia-body">
          <div className="copy">
            <p className="lead">
              Entre Cáceres y Badajoz nace de una filosofía sencilla: acercar lo mejor de nuestra tierra a tu mesa y compartir la esencia de
              la gastronomía extremeña.
            </p>
            <p>
              En pleno corazón del barrio de Salamanca, somos un punto de encuentro para quienes disfrutan de los sabores auténticos, las
              buenas conversaciones y los momentos compartidos alrededor de una mesa.
            </p>
            <p>
              Rendimos homenaje a la riqueza gastronómica de Extremadura a través de una cuidada selección de tapas y raciones, donde los
              emblemáticos jamones y embutidos ibéricos, los buenos vinos y las cervezas bien tiradas son protagonistas.
            </p>
            <p>
              Más que un lugar donde comer, somos ese rincón al que siempre apetece volver. Un espacio donde la tradición, la cercanía y el
              buen ambiente forman parte de nuestra identidad.
            </p>
          </div>
          <p className="pull">
            <strong>Porque no hace falta viajar a Extremadura para sentirse como en casa.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
