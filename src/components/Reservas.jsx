import { useEffect, useRef, useState } from 'react';
import { restaurant } from '../data/restaurant.js';
import Icon from './Icon.jsx';

/*
  Reservas por WhatsApp, mismo flujo que Tendido 11:
  - Se validan los campos; si hay errores se muestra un resumen con enlaces a cada campo y no se abre WhatsApp.
  - Si todo está bien, se abre un enlace normal https://wa.me/<número>?text=<mensaje> con la solicitud escrita.
    En el móvil abre la app de WhatsApp; en el ordenador, WhatsApp abre su página para continuar en la app o en WhatsApp Web.
  - No es la API oficial de WhatsApp: no hay servidor, cuenta de empresa ni credenciales. El cliente envía el mensaje él mismo.
  - La web no puede saber si el cliente pulsa «Enviar», así que nunca dice «enviada» ni «confirmada».
*/

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const FIELDS = ['nombre', 'telefono', 'fecha', 'hora', 'personas'];

// Fecha y hora actuales en Madrid, sea cual sea la zona horaria del dispositivo.
const madrid = () => {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Madrid',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(new Date())
      .map(({ type, value }) => [type, value]),
  );
  return { fecha: `${p.year}-${p.month}-${p.day}`, min: Number(p.hour) * 60 + Number(p.minute) };
};

const diaDe = (iso) => new Date(`${iso}T12:00:00Z`).getUTCDay();

// Quita saltos de línea y caracteres de control para que el mensaje quede limpio.
const limpiar = (v, max) =>
  String(v || '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);

function validar(d) {
  const err = {};
  const ahora = madrid();
  if (limpiar(d.nombre, 80).length < 2) err.nombre = 'Escribe tu nombre.';
  const tel = String(d.telefono || '').replace(/[\s().-]/g, '');
  if (!/^\+?\d{9,15}$/.test(tel)) err.telefono = 'Escribe un teléfono válido (al menos 9 cifras).';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.fecha || '')) err.fecha = 'Elige una fecha.';
  else if (d.fecha < ahora.fecha) err.fecha = 'La fecha no puede ser anterior a hoy.';
  if (!/^\d{2}:\d{2}$/.test(d.hora || '')) err.hora = 'Elige una hora.';
  else {
    // Abrimos todos los días de 7:00 a 1:00: no se aceptan horas después de la 1:00 ni antes de las 7:00.
    const [h, m] = d.hora.split(':').map(Number);
    const min = h * 60 + m;
    if (min > 60 && min < 7 * 60) err.hora = 'Abrimos todos los días de 7:00 a 1:00.';
    else if (!err.fecha && d.fecha === ahora.fecha && min >= 7 * 60 && min <= ahora.min) err.hora = 'Esa hora ya ha pasado.';
  }
  const personas = Number(d.personas);
  if (!Number.isInteger(personas) || personas < 1 || personas > 30) err.personas = 'Indica entre 1 y 30 personas.';
  return err;
}

function mensaje(d) {
  const [y, m, dd] = d.fecha.split('-');
  return [
    `Hola, quiero solicitar una reserva en ${restaurant.name}:`,
    `Nombre: ${limpiar(d.nombre, 80)}`,
    `Teléfono: ${limpiar(d.telefono, 20)}`,
    `Fecha: ${DIAS[diaDe(d.fecha)]} ${dd}/${m}/${y}`,
    `Hora: ${d.hora}`,
    `Personas: ${Number(d.personas)}`,
    `Comentarios: ${limpiar(d.comentarios, 500) || '—'}`,
    '',
    '(Solicitud enviada desde la web. Quedo a la espera de vuestra confirmación.)',
  ].join('\n');
}

export default function Reservas() {
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const formRef = useRef(null);
  const summaryRef = useRef(null);
  const resultRef = useRef(null);
  // La fecha mínima se calcula en el navegador (el HTML prerenderizado no puede saber qué día es hoy).
  const [hoy, setHoy] = useState(undefined);
  useEffect(() => setHoy(madrid().fecha), []);

  const onSubmit = (e) => {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(e.currentTarget));
    const err = validar(datos);
    setErrors(err);
    if (Object.keys(err).length) {
      setResult(null);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    const url = `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(mensaje(datos))}`;
    // Se abre en una pestaña nueva y se corta el vínculo con esta página por seguridad.
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    setResult({ opened: Boolean(win), url });
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  // Abre el calendario o el reloj nativo al tocar cualquier parte del campo (donde el navegador lo permite).
  const openPicker = (e) => {
    try {
      e.currentTarget.showPicker?.();
    } catch {
      /* algunos navegadores no lo permiten: se usa el comportamiento nativo */
    }
  };

  const goToField = (e, name) => {
    e.preventDefault();
    formRef.current?.elements[name]?.focus();
  };

  // Propiedades comunes de cada campo: id, estado de error y descripción accesible.
  const field = (name, hint) => ({
    id: `r-${name}`,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': [hint && `r-${name}-ayuda`, errors[name] && `e-${name}`].filter(Boolean).join(' ') || undefined,
  });
  const errorFor = (name) =>
    errors[name] ? (
      <p className="field-error" id={`e-${name}`}>
        <Icon name="alert" /> {errors[name]}
      </p>
    ) : null;

  const errorKeys = FIELDS.filter((f) => errors[f]);

  return (
    <section id="reservas" className="section reservation" aria-labelledby="reservas-title">
      <div className="wrap reserve-grid">
        <div className="reserve-copy">
          <span className="eyebrow">Tu próximo encuentro</span>
          <h2 id="reservas-title">Nos vemos en la mesa.</h2>
          <p>Rellena el formulario y pulsa el botón: WhatsApp se abrirá con tu solicitud ya escrita.</p>
          <ol className="reserve-steps">
            {/* El texto va en un único <span>: la <li> es una rejilla (número | texto) y cada nodo suelto sería una celda */}
            <li>
              <span>
                Revisa el mensaje en WhatsApp y pulsa <strong>Enviar</strong>.
              </span>
            </li>
            <li>
              <span>La reserva no queda confirmada hasta que el restaurante te responda.</span>
            </li>
          </ol>
          <ul className="reserve-facts">
            <li>
              <Icon name="clock" className="contact-icon" />
              <span>
                <b>Horario</b>
                {restaurant.hoursSummary}
              </span>
            </li>
            <li>
              <Icon name="phone" className="contact-icon" />
              <span>
                <b>¿Prefieres llamar?</b>
                <a href={restaurant.phoneHref}>{restaurant.phoneLabel}</a>
              </span>
            </li>
          </ul>
        </div>

        <form className="form" ref={formRef} onSubmit={onSubmit} noValidate aria-describedby="reserva-ayuda">
          <p className="form-help full" id="reserva-ayuda">
            Todos los campos son obligatorios salvo los comentarios.
          </p>
          {errorKeys.length > 0 && (
            <div className="form-summary full" role="alert" tabIndex={-1} ref={summaryRef}>
              <strong>Revisa {errorKeys.length === 1 ? 'este campo' : 'estos campos'}:</strong>
              <ul>
                {errorKeys.map((k) => (
                  <li key={k}>
                    <a href={`#r-${k}`} onClick={(e) => goToField(e, k)}>
                      {errors[k]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="field full">
            <label htmlFor="r-nombre">Nombre</label>
            <input {...field('nombre')} required maxLength={80} autoComplete="name" />
            {errorFor('nombre')}
          </div>
          <div className="field full">
            <label htmlFor="r-telefono">Teléfono de contacto</label>
            <input {...field('telefono')} type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} />
            {errorFor('telefono')}
          </div>
          <div className="field">
            <label htmlFor="r-fecha">Fecha</label>
            <div className="input-icon">
              <input {...field('fecha')} type="date" required min={hoy} onClick={openPicker} />
              <Icon name="calendar" />
            </div>
            {errorFor('fecha')}
          </div>
          <div className="field">
            <label htmlFor="r-hora">Hora</label>
            <div className="input-icon">
              <input {...field('hora', true)} type="time" required step={900} onClick={openPicker} />
              <Icon name="clock" />
            </div>
            <p className="field-hint" id="r-hora-ayuda">
              Todos los días, 7:00–1:00
            </p>
            {errorFor('hora')}
          </div>
          <div className="field full">
            <label htmlFor="r-personas">Número de personas</label>
            <input {...field('personas')} type="number" min={1} max={30} defaultValue={2} required inputMode="numeric" />
            {errorFor('personas')}
          </div>
          <div className="field full">
            <label htmlFor="r-comentarios">
              Comentarios <span className="opt">(opcional)</span>
            </label>
            <textarea id="r-comentarios" name="comentarios" rows={3} maxLength={500} />
          </div>

          <button className="btn light full btn-submit" type="submit">
            <Icon name="chat" />
            Solicitar reserva por WhatsApp
          </button>
          <p className="form-note full">
            Tus datos solo se usan para escribir el mensaje de WhatsApp. Esta web no los guarda ni los envía a ningún otro sitio.
          </p>

          {result && (
            <div className="whatsapp-result full" role="status" tabIndex={-1} ref={resultRef}>
              <b>Falta un paso: envía el mensaje</b>
              <p>
                {result.opened
                  ? 'Hemos abierto WhatsApp con tu solicitud escrita. '
                  : 'Tu navegador no ha abierto WhatsApp automáticamente. '}
                <strong>Pulsa «Enviar» en WhatsApp para que llegue al restaurante</strong>; hasta entonces no la recibimos. Aunque la
                envíes, la reserva no está confirmada hasta que te respondamos.
              </p>
              <a className="btn light" href={result.url} target="_blank" rel="noopener noreferrer">
                {result.opened ? 'Volver a abrir WhatsApp' : 'Abrir WhatsApp'} <Icon name="external" />
              </a>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
