// Copia la app web (../app/index.html), alphaTab y los bancos de sonido a ./web
// para que la versión PC funcione sin internet ni servidor.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const web = path.join(root, 'web');
const at = path.join(root, 'node_modules', '@coderline', 'alphatab', 'dist');
const cache = path.join(root, 'soundfonts');

// GeneralUser GS de S. Christian Collins: banco de sonidos libre (~31 MB), suena
// mucho más natural que el Sonivox que trae alphaTab. Se descarga una vez.
const GU_BASE = 'https://raw.githubusercontent.com/mrbumpy409/GeneralUser-GS/main/';
const GU_FILES = [
  ['GeneralUser-GS.sf2', 'GeneralUser-GS.sf2'],
  ['documentation/LICENSE.txt', 'GeneralUser-GS-LICENSE.txt']
];

async function download(url, dest) {
  console.log('Descargando ' + url + ' …');
  const res = await fetch(url);
  if (!res.ok) throw new Error('HTTP ' + res.status + ' al descargar ' + url);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest + '.part', buf);
  fs.renameSync(dest + '.part', dest);
}

(async () => {
  fs.mkdirSync(cache, { recursive: true });
  for (const [src, name] of GU_FILES) {
    const dest = path.join(cache, name);
    if (!fs.existsSync(dest)) await download(GU_BASE + src, dest);
  }

  fs.rmSync(web, { recursive: true, force: true });
  const sfDir = path.join(web, 'alphatab', 'soundfont');
  fs.mkdirSync(sfDir, { recursive: true });

  fs.copyFileSync(path.join(root, '..', 'app', 'index.html'), path.join(web, 'index.html'));
  fs.copyFileSync(path.join(at, 'alphaTab.js'), path.join(web, 'alphatab', 'alphaTab.js'));
  fs.cpSync(path.join(at, 'font'), path.join(web, 'alphatab', 'font'), { recursive: true });
  for (const f of ['sonivox.sf2', 'LICENSE']) {
    fs.copyFileSync(path.join(at, 'soundfont', f), path.join(sfDir, f === 'LICENSE' ? 'sonivox-LICENSE' : f));
  }
  for (const [, name] of GU_FILES) fs.copyFileSync(path.join(cache, name), path.join(sfDir, name));
  console.log('web/ listo');
})().catch(e => { console.error(e.message); process.exit(1); });
