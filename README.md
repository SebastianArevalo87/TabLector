# 🎸 TabLector

Lector y reproductor de **tablaturas** para PC: abre tus archivos `.gp`, `.gp5`, `.gpx` o MusicXML, los dibuja (partitura + tablatura) y los reproduce con sonido, con un cursor que sigue las notas. Pensado para practicar: cambia la velocidad, el tono, repite tramos y equilibra los instrumentos.

🌐 **Sitio web:** https://sebastianarevalo87.github.io/TabLector/ · **[Usar en el navegador](https://sebastianarevalo87.github.io/TabLector/app/)** sin instalar nada.

## Descargar (Windows)

Entra a **[Releases](https://github.com/SebastianArevalo87/TabLector/releases/latest)** y descarga uno de estos archivos:

| Archivo | Qué es |
|---|---|
| `TabLector-Setup-x.y.z.exe` | **Instalador**: crea accesos directos y hace que las tablaturas se abran con doble clic |
| `TabLector-Portable-x.y.z.exe` | **Portable**: se ejecuta sin instalar (por ejemplo, desde un pendrive) |

No necesita internet: todo (incluidos los sonidos) va dentro del programa.

> Windows puede mostrar el aviso de SmartScreen ("Windows protegió su PC") porque el ejecutable no está firmado. Pulsa **Más información → Ejecutar de todas formas**.

## ❤ Apoya el proyecto

TabLector es gratis y lo seguirá siendo. Si te sirve para practicar y quieres apoyar su desarrollo, puedes hacer una donación:

[![Donar con Mercado Pago](https://img.shields.io/badge/Donar-Mercado%20Pago-00B1EA?style=for-the-badge)](https://link.mercadopago.cl/se1sd0ce) [![Donar con Ko-fi](https://img.shields.io/badge/Donar-Ko--fi-FF5E5B?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ko-fi.com/sebastianalonso0893)

¡Gracias! 🎸

## Funciones

- Abre tablaturas **.gp, .gp3, .gp4, .gp5, .gpx** y **MusicXML** (.musicxml, .xml, .mxl): con **Abrir archivo… (Ctrl+O)**, arrastrándolas a la ventana o con doble clic en el archivo.
- **Reproductor**: reproducir / pausa con la **barra espaciadora**, detener y barra de progreso para saltar.
- **Pistas**: clic para verla, **M** para silenciarla, **S** para escucharla sola y **volumen** propio para cada una.
- **Tono**: sube o baja la canción completa de a medio tono (partitura, trastes y sonido) con **Ctrl+↑ / Ctrl+↓**.
- **Práctica**: velocidad de 25 % a 125 %, metrónomo, cuenta de entrada y **repetir** un tramo (arrastra sobre los compases para seleccionarlo).
- **Sonido**: banco de sonidos realista [GeneralUser GS](https://schristiancollins.com/generaluser.php), uno básico más liviano, o **cualquier .sf2** que descargues.
- **Ecualizador** de 5 bandas con ajustes rápidos (*Guitarra al frente*, *Más graves*…) y **volumen general**.
- **Vista**: página u horizontal, partitura + tab / solo tab / solo partitura, y zoom (**Ctrl + / Ctrl −**).

## Para desarrolladores

TabLector está construido sobre [alphaTab](https://github.com/CoderLine/alphaTab), una librería open source que lee el formato, dibuja la partitura y sintetiza el audio. La versión PC es la misma página empaquetada con [Electron](https://www.electronjs.org/).

### Probar o compilar la versión PC

Requiere **Node.js** 18 o superior.

```bash
git clone https://github.com/SebastianArevalo87/TabLector.git
cd TabLector/pc
npm install
npm start        # abre la app sin instalar
npm run dist     # genera el instalador y el portable en pc/dist/
```

La primera vez se descarga el banco de sonidos GeneralUser GS (~31 MB) y queda guardado en `pc/soundfonts/`.

### Publicar una versión

No hace falta compilar en tu PC: basta con crear una etiqueta de versión y subirla.

```bash
git tag v1.0.0
git push origin v1.0.0
```

GitHub Actions ([`.github/workflows/release.yml`](.github/workflows/release.yml)) compila el instalador y la versión portable en Windows y los publica en un Release llamado *TabLector v1.0.0*. La versión de la app se toma de la etiqueta. Tarda unos 5 minutos y se puede seguir en la pestaña **Actions**.

También se puede lanzar a mano desde **Actions → Release PC → Run workflow**: así solo compila y deja los `.exe` como artefacto, sin publicar nada.

### Versión web

`index.html` también funciona en el navegador, con alphaTab y los sonidos básicos desde el CDN de jsDelivr. Hay que servirlo desde un servidor local (abrirlo con doble clic, `file://`, bloquea los *workers* que usa alphaTab):

```bash
python -m http.server 8765     # o: npx serve -l 8765
```

y entrar a **http://localhost:8765**.

### Estructura

```
index.html                # toda la aplicación (HTML + CSS + JavaScript)
pc/                       # versión PC (Electron)
  main.js                 # ventana, menú, apertura de archivos
  preload.js              # puente entre la ventana y Electron
  scripts/prepare-web.js  # copia index.html, alphaTab y los sonidos a pc/web/
  build/icon.png          # ícono de la app
site/                     # sitio web (GitHub Pages): portada en español e inglés
  scripts/build-app.js    # copia index.html a site/app/ (versión web)
.github/workflows/        # compilación de los .exe y publicación del sitio
```

## Licencias y avisos

- alphaTab se distribuye bajo licencia MPL-2.0.
- GeneralUser GS es de S. Christian Collins y se incluye según su licencia, que permite redistribuirlo.
- Guitar Pro es una marca registrada de Arobas Music. TabLector es un proyecto independiente: solo es capaz de abrir ese formato de archivo y no está afiliado ni respaldado por Arobas Music.
- Usa solo tablaturas que tengas derecho a usar.

## Licencia

TabLector © 2026 Sebastián Arévalo. Es software libre bajo la licencia **GNU GPL v3.0** (ver [LICENSE](LICENSE)).

Puedes usar, estudiar, modificar y compartir el código, siempre que:

- mantengas el aviso de autoría y enlaces a este repositorio original (https://github.com/SebastianArevalo87/TabLector);
- publiques tu versión con su código fuente y bajo la misma licencia GPL-3.0;
- indiques claramente qué cambiaste.

El nombre **TabLector** y su logo no están incluidos en la licencia: las versiones modificadas deben usar otro nombre y otro logo (GPL-3.0, sección 7).

TabLector usa [alphaTab](https://alphatab.net) (MPL-2.0).
