// Transcripción de la carta facilitada el 4/12/2026. Categorías de comida propuestas.
// Formato de cada plato: [nombre, precio, códigos de alérgenos, precio botella]
// null / sin códigos = la carta no indica códigos; NO significa ausencia de alérgenos.
export const groups = [
  ['Para empezar', [
    ['Gilda', 3.75, [4]], ['Pincho de tortilla', 3.70, [3]], ['Ensaladilla con langostinos', 16, [2, 3, 7]],
    ['Tomate aliñado con cebolla y ventresca', 18, [4, 12]], ['Tortilla de camarones (2 ud.)', 6, [1, 2, 3, 4, 6, 7, 9, 10, 11, 12, 14]],
    ['Patatas bravas', 12, [1, 12]], ['Pimientos de Padrón', 13], ['Piparras en tempura', 16, [1, 3]], ['Berenjenas con miel de caña', 11, [1]],
  ]],
  ['Ibéricos y huevos', [
    ['Jamón ibérico', 22], ['Queso curado de oveja', 18, [7]], ['Huevos rotos con jamón ibérico o chistorra', 16.50, [3]],
    ['Huevos rotos con pulpo al ajillo', 17.50, [3, 14]],
  ]],
  ['Del mar', [
    ['Boquerones en vinagre', 16, [4]], ['Boquerones victorianos', 16, [4, 1]], ['Cazón en adobo', 15, [4, 1, 6, 10, 14, 2]],
    ['Calamares a la andaluza', 15, [14, 1]], ['Coquinas al ajillo', 18, [14]], ['Chopitos', 15, [14, 1]], ['Gambas al ajillo', 18, [2]],
  ]],
  ['De la tierra', [
    ['Croquetas de jamón', 14, [1, 3, 7, 10, 4]], ['Pincho moruno de cordero', 4.50],
    ['Tacos de solomillo al ajillo en sartén con patatas panaderas', 18], ['Torreznos de Soria', 15], ['Oreja a la plancha', 14, [8]],
    ['Cola de toro estofada', 25, [1, 12]], ['Solomillo al whisky', 17, [7]], ['Callos a la madrileña', 17, [1]],
  ]],
  ['Molletes', [['Calamares con alioli', 6.50, [1, 14, 7]], ['PIRIPI (lomo, bacon, queso, tomate y mayonesa)', 6.50, [7, 1]], ['De jamón', 6.50, [1]]]],
  ['Pan', [['Pan y picos', 1.70]]],
  ['Postres', [['Tarta de queso', 6.50, [1, 7, 3]], ['Tarta de chocolate', 6.50, [1, 7, 3]], ['Tarta de manzana', 6.50, [1, 7, 3]]]],
  ['Vinos', [
    ['Verdejo Rueda', 3.50, null, 16], ['Verdejo Frizzante', 3.50, null, 16], ['Albariño', 3.70, null, 17.50], ['Godello', 3.70, null, 17.50],
    ['Soft Twist', 3.80, null, 18], ['Ribera (roble)', 3.50, null, 16], ['Rioja (crianza)', 3.60, null, 17.50], ['Tinto de verano', 4], ['Rebujito', 4.50],
  ]],
  ['Cervezas', [['Doble', 3.60], ['Tercio (sin gluten)', 3.70], ['Tostada', 3.70], ['Alhambra', 3.80]]],
  ['Refrescos y zumos', [['Refrescos', 3.30], ['Zumos', 3.50], ['Zumo natural', 3.80]]],
  ['Combinados', [['Importación', 8], ['Importación Premium', 12]]],
];

export const allergens = [
  'Gluten', 'Crustáceos', 'Huevos', 'Pescado', 'Cacahuetes', 'Soja', 'Lácteos', 'Frutos de cáscara',
  'Apio', 'Mostaza', 'Granos de sésamo', 'Dióxido de azufre y sulfitos', 'Altramuces', 'Moluscos',
];

// Avisos que se muestran dentro de una categoría de la carta.
export const groupNotes = {
  Molletes: {
    title: 'Disponibilidad limitada:',
    text: 'los molletes pueden agotarse. Consulta con el restaurante o con el camarero antes de pedir.',
  },
};

// Categoría de la carta en la que está un plato (se usa como etiqueta en «El sabor de compartir»).
export const categoryOf = (label) => {
  const group = groups.find(([, items]) => items.some(([name]) => name === label));
  if (!group) throw new Error(`Plato no encontrado en la carta: ${label}`);
  return group[0];
};

const formatter = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });
export const euro = (n) => formatter.format(n);
