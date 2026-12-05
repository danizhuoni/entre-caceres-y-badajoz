// Mete en dist/index.html el HTML ya renderizado de la página y los datos estructurados.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const ssrDir = resolve('dist-ssr');
const { render, structuredData } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href);
const file = resolve('dist/index.html');
let html = await readFile(file, 'utf8');

const appHtml = render();
// "<" escapado para que ningún texto de la carta pueda cerrar la etiqueta <script>.
const jsonLd = JSON.stringify(structuredData()).replace(/</g, '\\u003c');

if (!html.includes('<div id="root"></div>')) throw new Error('No encuentro <div id="root"></div> en dist/index.html');
html = html
  .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  .replace('</head>', `    <script type="application/ld+json">${jsonLd}</script>\n  </head>`);

await writeFile(file, html);
await rm(ssrDir, { recursive: true, force: true });
console.log(`Prerenderizado: ${(appHtml.length / 1024).toFixed(1)} kB de HTML y datos estructurados en dist/index.html`);
