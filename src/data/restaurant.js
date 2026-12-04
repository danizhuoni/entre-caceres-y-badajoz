// Datos de contacto. Los enlaces de llamada y Google Maps son reales; el horario sigue pendiente.
const ADDRESS_QUERY = 'Calle de Don Ramón de la Cruz, 109, 28006 Madrid';
const q = encodeURIComponent(ADDRESS_QUERY);

export const restaurant = {
  name: 'Entre Cáceres y Badajoz',
  street: 'Calle de Don Ramón de la Cruz, 109',
  city: '28006 Madrid',
  phoneLabel: '916 55 66 18',
  phoneHref: 'tel:+34916556618',
  hours: null, // Pendiente de confirmación
  legal: 'Bar Entre Caceres S.L. · CIF B70721600',
  maps: {
    // Mapa insertado sin clave de API (formato de inserción clásico de Google Maps).
    embed: `https://www.google.com/maps?q=${q}&z=16&hl=es&output=embed`,
    open: `https://www.google.com/maps/search/?api=1&query=${q}`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
  },
};

export const navLinks = [
  { href: '#historia', label: 'Historia' },
  { href: '#carta', label: 'Carta' },
  { href: '#ambiente', label: 'Ambiente' },
  { href: '#conocenos', label: 'Conócenos' },
];
