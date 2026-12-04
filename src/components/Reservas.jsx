import { useState } from 'react';

const today = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};

// Modo demostración: genera la vista previa del mensaje de WhatsApp sin enviar nada.
export default function Reservas() {
  const [preview, setPreview] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const d = new FormData(form);
    setPreview(
      [
        'Vista previa (sin envío):',
        'Hola, me gustaría solicitar una reserva en Entre Cáceres y Badajoz.',
        `Nombre: ${d.get('nombre')}`,
        `Teléfono: ${d.get('telefono')}`,
        `Fecha: ${d.get('fecha')}`,
        `Hora: ${d.get('hora')}`,
        `Personas: ${d.get('personas')}`,
        `Comentarios: ${d.get('comentarios') || 'Ninguno'}`,
      ].join('\n'),
    );
  };

  return (
    <section id="reservas" className="section reservation">
      <div className="wrap reserve-grid">
        <div>
          <span className="eyebrow">Tu próximo encuentro</span>
          <h2>Nos vemos en la mesa.</h2>
          <p>Indica los detalles de tu visita. El restaurante confirmará la disponibilidad cuando el sistema de WhatsApp esté activo.</p>
          <p style={{ marginTop: 18, fontSize: '.8rem' }}>Modo demostración: no se enviarán datos a terceros.</p>
        </div>
        <form className="form" onSubmit={onSubmit}>
          <label className="field">
            Nombre
            <input name="nombre" required maxLength={80} autoComplete="name" placeholder="Tu nombre" />
          </label>
          <label className="field">
            Teléfono
            <input name="telefono" type="tel" required autoComplete="tel" placeholder="Tu teléfono" />
          </label>
          <label className="field">
            Fecha
            <input name="fecha" type="date" required min={today()} />
          </label>
          <label className="field">
            Hora
            <input name="hora" type="time" required />
          </label>
          <label className="field full">
            Personas
            <input name="personas" type="number" min={1} max={30} defaultValue={2} required />
          </label>
          <label className="field full">
            Comentarios (opcional)
            <textarea name="comentarios" rows={3} maxLength={500} placeholder="¿Algo que debamos saber?" />
          </label>
          <button className="btn light full" type="submit">
            Simular solicitud por WhatsApp ↗
          </button>
          {preview && (
            <div className="preview full" role="status">
              {preview}
            </div>
          )}
          <p className="subtle full" style={{ color: '#c8d6c4' }}>
            Solicitud no confirmada. Número de WhatsApp y horario pendientes.
          </p>
        </form>
      </div>
    </section>
  );
}
