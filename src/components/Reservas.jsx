import { useRef, useState } from 'react';
import { restaurant } from '../data/restaurant.js';

/*
  Reservas por WhatsApp (mismo comportamiento que Tendido 11):
  al enviar el formulario se abre WhatsApp con el mensaje ya escrito. La persona tiene que pulsar «Enviar»
  en WhatsApp; la web no puede saber si lo hace, así que nunca decimos «enviada» ni «confirmada».
  La web no guarda ni envía los datos a ningún servidor: solo los coloca en el texto del mensaje.
*/

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const pad = (n) => String(n).padStart(2, '0');
const isoHoy = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
// Quita saltos de línea y caracteres de control para que el mensaje quede limpio.
const limpiar = (v, max) =>
  String(v || '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);

function validar(d) {
  const err = {};
  if (limpiar(d.nombre, 80).length < 2) err.nombre = 'Escribe tu nombre.';
  const digitos = String(d.telefono || '').replace(/\D/g, '');
  if (!/^[+\d\s().-]*$/.test(d.telefono || '') || digitos.length < 9 || digitos.length > 15)
    err.telefono = 'Escribe un teléfono válido (al menos 9 cifras).';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.fecha || '')) err.fecha = 'Elige una fecha.';
  else if (d.fecha < isoHoy()) err.fecha = 'La fecha no puede ser anterior a hoy.';
  if (!/^\d{2}:\d{2}$/.test(d.hora || '')) err.hora = 'Elige una hora.';
  else {
    // Abrimos todos los días de 7:00 a 1:00: no se aceptan horas entre la 1:00 y las 6:59.
    const [h, m] = d.hora.split(':').map(Number);
    const min = h * 60 + m;
    if (min > 60 && min < 7 * 60) err.hora = 'Abrimos todos los días de 7:00 a 1:00.';
    else if (!err.fecha && d.fecha === isoHoy()) {
      const now = new Date();
      if (min >= 7 * 60 && min < now.getHours() * 60 + now.getMinutes()) err.hora = 'Esa hora ya ha pasado hoy.';
    }
  }
  const personas = Number(d.personas);
  if (!Number.isInteger(personas) || personas < 1 || personas > 30) err.personas = 'Indica entre 1 y 30 personas.';
  return err;
}

function mensaje(d) {
  const [y, m, dd] = d.fecha.split('-');
  const dia = DIAS[new Date(Number(y), Number(m) - 1, Number(dd)).getDay()];
  return [
    `Hola, quiero solicitar una reserva en ${restaurant.name}:`,
    `Nombre: ${limpiar(d.nombre, 80)}`,
    `Teléfono: ${limpiar(d.telefono, 20)}`,
    `Fecha: ${dia} ${dd}/${m}/${y}`,
    `Hora: ${d.hora}`,
    `Personas: ${Number(d.personas)}`,
    `Comentarios: ${limpiar(d.comentarios, 500) || '—'}`,
    '',
    'Quedo a la espera de vuestra confirmación.',
  ].join('\n');
}

const esMovil = () =>
  /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || window.matchMedia('(pointer: coarse)').matches;

const FIELDS = ['nombre', 'telefono', 'fecha', 'hora', 'personas'];

export default function Reservas() {
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const resultRef = useRef(null);
  const formRef = useRef(null);

  const onSubmit = (e) => {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(e.currentTarget));
    const err = validar(datos);
    setErrors(err);
    if (Object.keys(err).length) {
      setResult(null);
      const first = FIELDS.find((f) => err[f]);
      formRef.current?.elements[first]?.focus();
      return;
    }

    const texto = encodeURIComponent(mensaje(datos));
    const appUrl = `https://wa.me/${restaurant.whatsapp}?text=${texto}`;
    const webUrl = `https://web.whatsapp.com/send?phone=${restaurant.whatsapp}&text=${texto}`;
    const movil = esMovil();
    const url = movil ? appUrl : webUrl;

    // Se abre en una pestaña nueva; se corta el vínculo con esta página por seguridad.
    const win = window.open(url, '_blank');
    if (win) win.opener = null;

    setResult({ opened: Boolean(win), movil, appUrl, webUrl });
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  const fieldProps = (name) => ({
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `err-${name}` : undefined,
  });
  const errorMsg = (name) =>
    errors[name] ? (
      <span className="field-error" id={`err-${name}`}>
        {errors[name]}
      </span>
    ) : null;

  return (
    <section id="reservas" className="section reservation" aria-labelledby="reservas-title">
      <div className="wrap reserve-grid">
        <div>
          <span className="eyebrow">Tu próximo encuentro</span>
          <h2 id="reservas-title">Nos vemos en la mesa.</h2>
          <p>
            Rellena el formulario y abriremos WhatsApp con tu solicitud ya escrita. Solo tienes que revisarla y pulsar <strong>Enviar</strong>.
            Te responderemos por WhatsApp para confirmar la reserva.
          </p>
          <ul className="reserve-facts">
            <li>
              <b>Horario</b>
              {restaurant.hours}
            </li>
            <li>
              <b>¿Prefieres llamar?</b>
              <a href={restaurant.phoneHref}>{restaurant.phoneLabel}</a>
            </li>
          </ul>
        </div>
        <form className="form" ref={formRef} onSubmit={onSubmit} noValidate>
          <label className="field">
            Nombre
            <input {...fieldProps('nombre')} required maxLength={80} autoComplete="name" placeholder="Tu nombre" />
            {errorMsg('nombre')}
          </label>
          <label className="field">
            Teléfono
            <input {...fieldProps('telefono')} type="tel" required inputMode="tel" autoComplete="tel" maxLength={20} placeholder="Tu teléfono" />
            {errorMsg('telefono')}
          </label>
          <label className="field">
            Fecha
            <input {...fieldProps('fecha')} type="date" required min={isoHoy()} />
            {errorMsg('fecha')}
          </label>
          <label className="field">
            Hora
            <input {...fieldProps('hora')} type="time" required step={900} />
            {errorMsg('hora')}
          </label>
          <label className="field full">
            Personas
            <input {...fieldProps('personas')} type="number" min={1} max={30} defaultValue={2} required inputMode="numeric" />
            {errorMsg('personas')}
          </label>
          <label className="field full">
            Comentarios (opcional)
            <textarea name="comentarios" rows={3} maxLength={500} placeholder="Terraza, alergias, carrito de bebé…" />
          </label>
          <button className="btn light full" type="submit">
            Preparar reserva en WhatsApp ↗
          </button>
          <p className="form-note full">
            Tus datos solo se usan para escribir el mensaje de WhatsApp. Esta web no los guarda ni los envía a ningún otro sitio. La reserva no
            queda confirmada hasta que el restaurante te responda.
          </p>
          {result && (
            <div className="whatsapp-result full" role="status" tabIndex={-1} ref={resultRef}>
              <b>Falta un paso: envía el mensaje</b>
              <p>
                {result.opened ? 'Hemos abierto WhatsApp con tu solicitud escrita. ' : 'Tu navegador no ha abierto WhatsApp automáticamente. '}
                <strong>Pulsa «Enviar» en WhatsApp para que llegue al restaurante</strong>; hasta entonces no la recibimos. Aunque la envíes, la
                reserva no está confirmada hasta que te respondamos.
              </p>
              <div className="actions">
                <a className="btn light" href={result.movil ? result.appUrl : result.webUrl} target="_blank" rel="noopener noreferrer">
                  {result.opened ? 'Volver a abrir WhatsApp' : 'Abrir WhatsApp'} ↗
                </a>
                <a className="btn outline" href={result.movil ? result.webUrl : result.appUrl} target="_blank" rel="noopener noreferrer">
                  {result.movil ? 'Usar WhatsApp Web' : 'Usar la app de WhatsApp'} ↗
                </a>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
