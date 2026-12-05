import { useState } from 'react';
import { allergens, euro, groupNotes, groups } from '../data/menu.js';
import Icon from './Icon.jsx';

const filters = ['Todo', ...groups.map(([name]) => name)];

function MenuItem({ label, price, codes, bottle }) {
  return (
    <div className="menu-item">
      <div>
        {label}
        {codes?.length ? <small>Alérgenos indicados: {codes.map((n) => allergens[n - 1]).join(', ')}</small> : null}
      </div>
      <div className="prices">
        {bottle ? (
          <>
            {euro(price)} <small>Copa</small>
            {euro(bottle)} <small>Botella</small>
          </>
        ) : (
          euro(price)
        )}
      </div>
    </div>
  );
}

export default function Carta() {
  const [filter, setFilter] = useState('Todo');
  const visible = groups.filter(([name]) => filter === 'Todo' || name === filter);

  return (
    <section id="carta" className="section menu-section">
      <div className="wrap">
        <span className="eyebrow">Gastronomía</span>
        <h2>Nuestra carta.</h2>
        <p>Elige lo que te apetece. Precios de la carta facilitada por el restaurante, IVA incluido.</p>
        <div className="filters" role="group" aria-label="Filtrar carta">
          {filters.map((f) => (
            <button key={f} type="button" className="filter" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <div className="menu-grid" aria-live="polite">
          {visible.map(([name, items]) => (
            <section className="menu-group" key={name}>
              <h3>{name}</h3>
              {groupNotes[name] && (
                <p className="menu-note" role="note">
                  <strong>{groupNotes[name].title}</strong> {groupNotes[name].text}
                </p>
              )}
              {items.map(([label, price, codes, bottle]) => (
                <MenuItem key={label} label={label} price={price} codes={codes} bottle={bottle} />
              ))}
            </section>
          ))}
        </div>
        <div className="allergen-box">
          <details>
            <summary>
              Información sobre alérgenos <Icon name="chevronDown" className="summary-icon" />
            </summary>
            <div className="allergen-list">
              {allergens.map((a, i) => (
                <span key={a}>
                  {i + 1}. {a}
                </span>
              ))}
            </div>
            <p>
              Se muestran los alérgenos indicados en la carta original. Si no se indican códigos, no significa que el plato esté libre de
              alérgenos. Consulta al personal antes de pedir si tienes alergias o intolerancias.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
