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

## Versión Android (Google Play)

La app Android es la misma `index.html` empaquetada con [Capacitor](https://capacitorjs.com/) en `android/`. Lleva alphaTab y los dos bancos de sonido dentro, así que funciona sin internet. Lo propio de Android (abrir archivos desde otras apps, el menú Compartir al exportar, la pantalla encendida mientras suena) está en `android/proyecto/app/src/main/java/com/tablector/TabLectorPlugin.java`; en la página, el bloque «app Android» al final de `index.html` (se activa con `window.NATIVE`). En Android no se muestran las donaciones (política de pagos de Google Play) ni Imprimir.

No hace falta Android Studio: [`.github/workflows/android.yml`](.github/workflows/android.yml) compila al subir la misma etiqueta `v1.2.3` de la versión PC (o a mano desde **Actions → Android → Run workflow**) y deja como artefactos:

- `TabLector-1.2.3.aab`: el paquete para subir a Google Play Console.
- `TabLector-1.2.3-prueba.apk`: para instalar directo en un teléfono. Se instala aparte (`com.tablector.prueba`), sin chocar con la versión de la tienda.

El código de versión de Android se calcula de la etiqueta: 1.2.3 → 10203.

El `.aab` se firma con la **llave de subida**, que va en estos secretos del repo (**Settings → Secrets and variables → Actions**). Sin ellos solo sale el `.apk` de prueba.

| Secreto | Valor |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | El archivo `.jks` en base64 |
| `ANDROID_KEYSTORE_PASSWORD` | Contraseña del almacén |
| `ANDROID_KEY_ALIAS` | Alias de la llave |
| `ANDROID_KEY_PASSWORD` | Contraseña de la llave |

Google Play guarda la firma definitiva de la app (Play App Signing). Si la llave de subida se pierde, se pide una nueva en Play Console → Integridad de la app.

Para compilar en tu PC (requiere Node.js 24, JDK 21 y el SDK de Android):

```bash
cd android
npm install
npm run sync                 # copia la app web y los sonidos a android/proyecto
cd proyecto && ./gradlew assembleDebug
```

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
android/                  # app Android (Capacitor): proyecto/ es el proyecto nativo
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
