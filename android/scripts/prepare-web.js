// Copia la app web (../app/index.html), alphaTab y los bancos de sonido a ./www
// para que la versión Android funcione sin internet. Capacitor toma ./www
// y lo pone dentro de la app (npx cap sync).
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const www = path.join(root, 'www');
const at = path.join(root, 'node_modules', '@coderline', 'alphatab', 'dist');
const cache = path.join(root, 'soundfonts');

// GeneralUser GS de S. Christian Collins: banco de sonidos libre (~31 MB),
// el mismo de la versión PC. Se descarga una vez y queda en ./soundfonts.
const GU_BASE = 'https://raw.githubusercontent.com/mrbumpy409/GeneralUser-GS/main/';
const GU_FILES = [
  ['GeneralUser-GS.sf2', 'GeneralUser-GS.sf2'],
  ['documentation/LICENSE.txt', 'GeneralUser-GS-LICENSE.txt']
];

async function download(url, dest) {
  console.log('Descargando ' + url + ' …');
  const res = await fetch(url);
  if (!res.ok) throw new Error('HTTP ' + res.status + ' al descargar ' + url);
  fs.writeFileSync(dest + '.part', Buffer.from(await res.arrayBuffer()));
  fs.renameSync(dest + '.part', dest);
}

(async () => {
  fs.mkdirSync(cache, { recursive: true });
  for (const [src, name] of GU_FILES) {
    const dest = path.join(cache, name);
    if (!fs.existsSync(dest)) await download(GU_BASE + src, dest);
  }

  fs.rmSync(www, { recursive: true, force: true });
  const sfDir = path.join(www, 'alphatab', 'soundfont');
  fs.mkdirSync(sfDir, { recursive: true });

  fs.copyFileSync(path.join(root, '..', 'app', 'index.html'), path.join(www, 'index.html'));
  fs.copyFileSync(path.join(at, 'alphaTab.js'), path.join(www, 'alphatab', 'alphaTab.js'));
  fs.cpSync(path.join(at, 'font'), path.join(www, 'alphatab', 'font'), { recursive: true });
  for (const f of ['sonivox.sf2', 'LICENSE']) {
    fs.copyFileSync(path.join(at, 'soundfont', f), path.join(sfDir, f === 'LICENSE' ? 'sonivox-LICENSE' : f));
  }
  for (const [, name] of GU_FILES) fs.copyFileSync(path.join(cache, name), path.join(sfDir, name));
  console.log('www/ listo');
})().catch(e => { console.error(e.message); process.exit(1); });
