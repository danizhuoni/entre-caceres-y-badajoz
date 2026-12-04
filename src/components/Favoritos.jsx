import Plate from './illustrations/Plate.jsx';
import { euro } from '../data/menu.js';

const favoritos = [
  ['Jamón ibérico', 22, 'Para compartir'],
  ['Croquetas de jamón', 14, 'Un clásico'],
  ['Torreznos de Soria', 15, 'De la tierra'],
];

export default function Favoritos() {
  return (
    <section className="section favoritos">
      <div className="wrap">
        <div className="section-title">
          <div>
            <span className="eyebrow">La mesa compartida</span>
            <h2>El sabor de compartir.</h2>
          </div>
          <a href="#carta" className="btn outline">Ver carta completa ↗</a>
        </div>
        <div className="food-grid">
          {favoritos.map(([name, price, tag], i) => (
            <article className="food-card" key={name}>
              <div className="food-art">
                <Plate variant={i} />
              </div>
              <div className="food-info">
                <span className="eyebrow">{tag}</span>
                <h3>{name}</h3>
                <span className="price">{euro(price)}</span>
                <p className="subtle">Ilustración provisional</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
