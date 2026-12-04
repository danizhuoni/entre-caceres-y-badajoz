import Barrel from './illustrations/Barrel.jsx';

// Une el antiguo bloque de portada («Un rincón de Extremadura en Madrid») con «Nuestra esencia».
// Todos los textos siguen siendo provisionales hasta que Rocío confirme la historia.
export default function Historia() {
  return (
    <section id="historia" className="section historia">
      <div className="wrap historia-grid">
        <div className="historia-copy">
          <span className="eyebrow">Nuestra historia · Texto provisional</span>
          <h2>
            Un rincón de <em>Extremadura</em> en Madrid.
          </h2>
          <p className="lead">Buenas tapas, conversaciones sin prisa y un lugar para compartir los momentos de siempre.</p>
          <blockquote className="pull">Hay lugares a los que siempre se vuelve.</blockquote>
          <div className="copy">
            <p>
              Entre Cáceres y Badajoz es un punto de encuentro en el barrio de Salamanca. Un espacio donde disfrutar de unas tapas,
              brindar con amigos y compartir una conversación.
            </p>
            <p>Con raíces extremeñas y un ambiente cercano, la propuesta es sencilla: hacer que cada visita sea una buena razón para volver.</p>
            <p className="subtle">Historia definitiva, fechas y fotografías pendientes de Rocío.</p>
          </div>
        </div>
        <figure className="historia-art">
          <Barrel />
          <figcaption className="art-caption">Ilustración conceptual · Fotografía pendiente</figcaption>
        </figure>
      </div>
    </section>
  );
}
