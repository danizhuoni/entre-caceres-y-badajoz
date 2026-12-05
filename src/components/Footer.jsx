import { restaurant } from '../data/restaurant.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          {restaurant.name} · {restaurant.legal}
        </div>
        <div>Diseño Welegance</div>
      </div>
    </footer>
  );
}
