const ADDRESS_QUERY = 'Calle de Don Ramón de la Cruz, 109, 28006 Madrid';
const q = encodeURIComponent(ADDRESS_QUERY);

export const restaurant = {
  name: 'Entre Cáceres y Badajoz',
  street: 'Calle de Don Ramón de la Cruz, 109',
  city: '28006 Madrid',
  phoneLabel: '916 55 66 18',
  phoneHref: 'tel:+34916556618',
  // Número que recibe las reservas: solo dígitos y prefijo de país (formato wa.me).
  whatsapp: '34667923001',
  whatsappLabel: '+34 667 92 30 01',
  // Horario confirmado: abre todos los días, también domingos y festivos, de 7:00 a 1:00.
  hoursSummary: 'Todos los días, de 7:00 a 1:00',
  schedule: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo', 'Festivos'].map((day) => ({
    day,
    hours: '7:00–1:00',
  })),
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
  { href: '#cerveza', label: 'La cerveza' },
  { href: '#conocenos', label: 'Conócenos' },
];

// Rutas relativas a /public/media: funcionan en local, en GitHub Pages (subcarpeta) y también
// en el HTML prerenderizado (la compilación del servidor no entiende base './' y pondría "/media/...").
export const media = (file) => `media/${file}`;
