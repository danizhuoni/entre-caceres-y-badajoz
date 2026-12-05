import { useEffect, useState } from 'react';
import { navLinks } from '../data/restaurant.js';
import Icon from './Icon.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#inicio" className="wordmark" onClick={close}>
          Entre Cáceres
          <br />y Badajoz
          <small>MADRID · EXTREMADURA</small>
        </a>
        <nav className={`navlinks${open ? ' open' : ''}`} id="navlinks" aria-label="Navegación principal">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>
              {l.label}
            </a>
          ))}
          <a href="#reservas" className="btn" onClick={close}>
            Reservar mesa <Icon name="arrowRight" />
          </a>
        </nav>
        <div className="mobile-toggle">
          <button type="button" aria-controls="navlinks" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <Icon name={open ? 'close' : 'menu'} size="1.25em" />
            {open ? 'Cerrar' : 'Menú'}
          </button>
        </div>
      </div>
    </header>
  );
}
