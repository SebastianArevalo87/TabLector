// Copia la app (../../app/index.html) a site/app/ para la versión web, agregando
// los datos que necesitan los buscadores. Lo usa el workflow de GitHub Pages.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', '..');
const out = path.join(root, 'site', 'app');
let html = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');

const head = `
<meta name="description" content="Abre y escucha tablaturas .gp, .gp5, .gpx y MusicXML directo en el navegador, gratis y sin instalar nada.">
<link rel="canonical" href="https://sebastianarevalo87.github.io/TabLector/app/">
<link rel="icon" type="image/png" href="../img/icono-64.png">`;
html = html.replace('<title>TabLector</title>', '<title>TabLector — Abrir tablaturas .gp, .gp5 y .gpx en el navegador</title>' + head);
if (!html.includes('rel="canonical"')) throw new Error('No se encontró el <title> de app/index.html');

fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), html);
console.log('site/app/index.html listo');
