// Después de firmar el instalador, su contenido cambia (se le agrega la firma).
// La app instalada compara la huella (sha512) y el tamaño que dice latest.yml
// antes de actualizarse, así que hay que recalcularlos, junto con el .blockmap
// que usa para descargar solo lo que cambió.
// Uso: node scripts/despues-de-firmar.js dist
const fs = require('fs');
const path = require('path');
const { buildBlockMap } = require('app-builder-lib/out/targets/blockmap/blockmap');

(async () => {
  const dir = path.resolve(process.argv[2] || 'dist');
  const ymlPath = path.join(dir, 'latest.yml');
  let yml = fs.readFileSync(ymlPath, 'utf8');
  const name = (yml.match(/^path:\s*(.+)$/m) || [])[1];
  if (!name) throw new Error('latest.yml no tiene "path:"');
  const exe = path.join(dir, name.trim());

  const info = await buildBlockMap(exe, 'gzip', exe + '.blockmap');
  yml = yml
    .replace(/sha512: .+/g, `sha512: ${info.sha512}`)
    .replace(/size: \d+/g, `size: ${info.size}`);
  fs.writeFileSync(ymlPath, yml);
  console.log(`latest.yml y ${name.trim()}.blockmap actualizados (${info.size} bytes)`);
})().catch(e => { console.error(e.message); process.exit(1); });
