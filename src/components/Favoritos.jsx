import { categoryOf } from '../data/menu.js';
import { media } from '../data/restaurant.js';
import Icon from './Icon.jsx';

// Nombre en la tarjeta, nombre exacto en la carta (para tomar su categoría) y foto. Sin precios: están en la carta.
const platos = [
  {
    name: 'Calamares a la andaluza',
    menu: 'Calamares a la andaluza',
    img: 'plato-calamares',
    alt: 'Ración de calamares a la andaluza rebozados, con limón y una salsa, en fuente blanca de borde azul.',
  },
  {
    name: 'Cazón en adobo',
    menu: 'Cazón en adobo',
    img: 'plato-cazon',
    alt: 'Dados de cazón en adobo fritos con limón y salsa, junto a una panera con picos.',
  },
  {
    name: 'Gambas al ajillo',
    menu: 'Gambas al ajillo',
    img: 'plato-gambas',
    alt: 'Gambas al ajillo en cazuela de barro con aceite, ajo y perejil, sobre un plato de cerámica azul y blanca.',
  },
  {
    name: 'Huevos rotos con jamón ibérico',
    menu: 'Huevos rotos con jamón ibérico o chistorra',
    img: 'plato-huevos-rotos',
    alt: 'Huevos rotos con lonchas de jamón ibérico sobre patatas fritas, en fuente blanca de borde azul.',
  },
  {
    name: 'Tacos de solomillo al ajillo en sartén con patatas panaderas',
    menu: 'Tacos de solomillo al ajillo en sartén con patatas panaderas',
    img: 'plato-tacos-solomillo',
    alt: 'Tacos de solomillo al ajillo con su salsa en una sartén de hierro, sobre patatas panaderas.',
  },
];

export default function Favoritos() {
  return (
    <section className="section favoritos" aria-labelledby="favoritos-title">
      <div className="wrap">
        <div className="section-title">
          <div>
            <span className="eyebrow">La mesa compartida</span>
            <h2 id="favoritos-title">El sabor de compartir.</h2>
          </div>
          <a href="#carta" className="btn outline">
            Ver carta completa <Icon name="arrowRight" />
          </a>
        </div>
      </div>
      <div className="wrap food-scroller">
        <ul className="food-grid">
          {platos.map(({ name, menu, img, alt }) => (
            <li className="food-card" key={img}>
              <div className="food-photo">
                <img
                  src={media(`${img}-640.jpg`)}
                  srcSet={`${media(`${img}-640.jpg`)} 640w, ${media(`${img}-1280.jpg`)} 1280w`}
                  sizes="(max-width: 540px) 75vw, (max-width: 1000px) 34vw, 230px"
                  width="640"
                  height="853"
                  loading="lazy"
                  decoding="async"
                  alt={alt}
                />
              </div>
              <div className="food-info">
                <span className="food-tag">{categoryOf(menu)}</span>
                <h3>{name}</h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
