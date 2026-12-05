import { restaurant } from './data/restaurant.js';
import { groups } from './data/menu.js';

// Dirección pública de la web. Si algún día hay dominio propio, se cambia aquí (y en public/sitemap.xml y robots.txt).
export const SITE_URL = 'https://danizhuoni.github.io/entre-caceres-y-badajoz/';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// Datos estructurados (schema.org) para Google: solo información confirmada, sin inventar valoraciones ni coordenadas.
export function structuredData() {
  const menu = {
    '@type': 'Menu',
    name: 'Carta',
    inLanguage: 'es',
    url: `${SITE_URL}#carta`,
    hasMenuSection: groups.map(([name, items]) => ({
      '@type': 'MenuSection',
      name,
      hasMenuItem: items.map(([itemName, price]) => ({
        '@type': 'MenuItem',
        name: itemName,
        offers: { '@type': 'Offer', price: price.toFixed(2), priceCurrency: 'EUR' },
      })),
    })),
  };
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${SITE_URL}#restaurante`,
    name: restaurant.name,
    url: SITE_URL,
    image: [`${SITE_URL}media/og-image.jpg`, `${SITE_URL}media/historia-rincon-1280.jpg`, `${SITE_URL}media/plato-calamares-1280.jpg`],
    description:
      'Bar de tapas y raciones con raíces extremeñas en Madrid: ibéricos, pescaíto, guisos, vinos y cervezas bien tiradas.',
    telephone: '+34916556618',
    address: {
      '@type': 'PostalAddress',
      streetAddress: restaurant.street,
      postalCode: '28006',
      addressLocality: 'Madrid',
      addressRegion: 'Madrid',
      addressCountry: 'ES',
    },
    hasMap: restaurant.maps.open,
    servesCuisine: ['Tapas', 'Española', 'Extremeña'],
    acceptsReservations: 'True',
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS, opens: '07:00', closes: '01:00' }],
    hasMenu: menu,
  };
}
