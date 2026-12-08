// Pone una versión nueva en los paquetes de Scoop y Chocolatey.
// Uso: node empaquetado/actualizar-version.js 1.2.1 <sha256 de TabLector-Setup-1.2.1.exe>
// (winget no se toca aquí: lo actualiza el workflow de release con Komac.)
const fs = require('fs');
const path = require('path');

const [version, sha] = process.argv.slice(2);
if (!/^\d+\.\d+\.\d+$/.test(version || '') || !/^[0-9a-f]{64}$/i.test(sha || '')) {
  console.error('Uso: node empaquetado/actualizar-version.js <versión x.y.z> <sha256>');
  process.exit(1);
}
const hash = sha.toLowerCase();
const url = `https://github.com/SebastianArevalo87/TabLector/releases/download/v${version}/TabLector-Setup-${version}.exe`;
const raiz = path.join(__dirname, '..');

function cambiar(rel, fn) {
  const p = path.join(raiz, rel);
  const antes = fs.readFileSync(p, 'utf8');
  const despues = fn(antes);
  fs.writeFileSync(p, despues);
  console.log((antes === despues ? 'sin cambios ' : 'actualizado ') + rel);
}

// Scoop
cambiar('bucket/tablector.json', s => {
  const j = JSON.parse(s);
  j.version = version;
  j.architecture['64bit'].url = url + '#/dl.7z';
  j.architecture['64bit'].hash = hash;
  return JSON.stringify(j, null, 4) + '\n';
});

// Chocolatey
cambiar('empaquetado/chocolatey/tablector.nuspec', s => s
  .replace(/<version>[^<]*<\/version>/, `<version>${version}</version>`)
  .replace(/releases\/tag\/v[^<]*<\/releaseNotes>/, `releases/tag/v${version}</releaseNotes>`));
cambiar('empaquetado/chocolatey/tools/chocolateyinstall.ps1', s => s
  .replace(/url64bit(\s*)= '[^']*'/, `url64bit$1= '${url}'`)
  .replace(/checksum64(\s*)= '[^']*'/, `checksum64$1= '${hash}'`));
