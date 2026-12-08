# Desarrollo de TabLector

Notas para compilar, probar y publicar TabLector. Para usar la app, mira el [README](README.es.md).

TabLector está construido sobre [alphaTab](https://github.com/CoderLine/alphaTab), una librería open source que lee el formato, dibuja la partitura y sintetiza el audio. La versión PC es la misma página empaquetada con [Electron](https://www.electronjs.org/).

## Probar o compilar la versión PC

Requiere **Node.js** 18 o superior.

```bash
git clone https://github.com/SebastianArevalo87/TabLector.git
cd TabLector/pc
npm install
npm start        # abre la app sin instalar
npm run dist     # genera el instalador y el portable en pc/dist/
```

La primera vez se descarga el banco de sonidos GeneralUser GS (~31 MB) y queda guardado en `pc/soundfonts/`.

## Versión web

`index.html` también funciona en el navegador, con alphaTab y los sonidos básicos desde el CDN de jsDelivr. Hay que servirlo desde un servidor local (abrirlo con doble clic, `file://`, bloquea los *workers* que usa alphaTab):

```bash
python -m http.server 8765     # o: npx serve -l 8765
```

y entrar a **http://localhost:8765**. El sitio (`site/`) se publica solo en GitHub Pages con cada push a `main`.

## Publicar una versión

No hace falta compilar en tu PC: basta con crear una etiqueta con la versión nueva y subirla. Por ejemplo, para la 1.2.1:

```bash
git tag v1.2.1
git push origin v1.2.1
```

GitHub Actions ([`.github/workflows/release.yml`](.github/workflows/release.yml)) compila el instalador y la versión portable en Windows y los publica en un Release llamado *TabLector v1.2.1*. La versión de la app se toma de la etiqueta. Tarda unos 5 minutos y se puede seguir en la pestaña **Actions**.

Después, el mismo workflow actualiza los paquetes de Scoop, Chocolatey y winget (ver [empaquetado/README.md](empaquetado/README.md)).

También se puede lanzar a mano desde **Actions → Release PC → Run workflow**: así solo compila y deja los `.exe` como artefacto, sin publicar nada.

La app instalada busca versiones nuevas en los Releases (usa `latest.yml`), así que el repositorio tiene que seguir siendo público.

## Firma de código (SignPath)

El workflow de release ya trae los pasos para firmar el instalador y el portable con [SignPath Foundation](https://signpath.org). Están apagados hasta que existan, en **Settings → Secrets and variables → Actions** del repo:

| Tipo | Nombre | Valor |
|---|---|---|
| Secret | `SIGNPATH_API_TOKEN` | Token de API del usuario de CI en SignPath |
| Variable | `SIGNPATH_ORGANIZATION_ID` | ID de la organización en SignPath |
| Variable (opcional) | `SIGNPATH_PROJECT_SLUG` | Si el proyecto no se llama `TabLector` |
| Variable (opcional) | `SIGNPATH_POLICY_SLUG` | Si la política no se llama `release-signing` |

Con eso, al subir una etiqueta: se compila, se envían los `.exe` a SignPath, el workflow espera a que apruebes la firma en SignPath (hasta 5 horas), recalcula `latest.yml` con `pc/scripts/despues-de-firmar.js` (si no, la actualización automática fallaría) y publica el Release ya firmado. La política pública está en el sitio: [es](https://sebastianarevalo87.github.io/TabLector/firma/) · [en](https://sebastianarevalo87.github.io/TabLector/en/code-signing/).

## Estructura

```
index.html                # toda la aplicación (HTML + CSS + JavaScript)
pc/                       # versión PC (Electron)
  main.js                 # ventana, menú, apertura de archivos, actualizaciones
  preload.js              # puente entre la ventana y Electron
  scripts/prepare-web.js  # copia index.html, alphaTab y los sonidos a pc/web/
  build/icon.png          # ícono de la app
site/                     # sitio web (GitHub Pages): portada en español e inglés
  scripts/build-app.js    # copia index.html a site/app/ (versión web)
bucket/                   # paquete de Scoop
empaquetado/              # paquetes de winget y Chocolatey, y cómo publicarlos
.github/workflows/        # compilación de los .exe, paquetes y publicación del sitio
```
