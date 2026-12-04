const espacios = ['El local', 'Tapas y bebidas', 'Nuestro equipo'];

export default function Ambiente() {
  return (
    <section className="section" id="ambiente">
      <div className="wrap">
        <span className="eyebrow">El ambiente</span>
        <h2>Los buenos momentos tienen un lugar.</h2>
        <div className="gallery">
          {espacios.map((s, i) => (
            <div className="placeholder" key={s}>
              <span className="num">0{i + 1}</span>
              <div>
                <h3>{s}</h3>
                <small>Espacio reservado para fotografía real</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
