// Solo se usa al compilar: genera el HTML de la página para que buscadores y redes lo lean sin ejecutar JavaScript.
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { structuredData } from './seo.js';

export const render = () => renderToString(<App />);
export { structuredData };
