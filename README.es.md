# 🎸 TabLector

[English](README.md) · **Español**

[![Última versión](https://img.shields.io/github/v/release/SebastianArevalo87/TabLector?label=versi%C3%B3n)](https://github.com/SebastianArevalo87/TabLector/releases/latest) [![Descargas](https://img.shields.io/github/downloads/SebastianArevalo87/TabLector/total?label=descargas)](https://github.com/SebastianArevalo87/TabLector/releases) [![Microsoft Store](https://img.shields.io/badge/Microsoft%20Store-obtener-0078D4?logo=microsoft&logoColor=white)](https://apps.microsoft.com/detail/9PBCPWHNNSST) [![Licencia: GPL-3.0](https://img.shields.io/github/license/SebastianArevalo87/TabLector?label=licencia)](LICENSE)

Lector y reproductor gratuito de **tablaturas** para **Windows, el navegador y Android**: abre tus archivos `.gp`, `.gp5`, `.gpx` o MusicXML, los dibuja (partitura + tablatura) y los reproduce con sonido, con un cursor que sigue las notas. Pensado para practicar: cambia la velocidad, el tono, repite tramos y equilibra los instrumentos.

🌐 **Sitio web:** https://sebastianarevalo87.github.io/TabLector/ · **[Usar en el navegador](https://sebastianarevalo87.github.io/TabLector/app/)** sin instalar nada.

<p align="center"><img src="site/img/app-principal.webp" alt="TabLector en Windows: tablatura con el mástil y el mezclador de pistas" width="76%"> <img src="site/img/cel-principal.webp" alt="TabLector en un celular Android" width="21%"></p>

## Descargar (Windows)

**Recomendado:** [Obtener en la Microsoft Store](https://apps.microsoft.com/detail/9PBCPWHNNSST). Se instala y se actualiza como cualquier app de la Store, sin el aviso de SmartScreen.

### Descarga directa

Entra a **[Releases](https://github.com/SebastianArevalo87/TabLector/releases/latest)** y descarga uno de estos archivos:

| Archivo | Qué es |
|---|---|
| `TabLector-Setup-x.y.z.exe` | **Instalador**: crea accesos directos, hace que las tablaturas se abran con doble clic y se actualiza solo |
| `TabLector-Portable-x.y.z.exe` | **Portable**: se ejecuta sin instalar (por ejemplo, desde un pendrive) |

No necesita internet: todo (incluidos los sonidos) va dentro del programa.

> Windows puede mostrar el aviso de SmartScreen ("Windows protegió su PC") porque el ejecutable no está firmado. Pulsa **Más información → Ejecutar de todas formas**.

### Con un comando

Con [Chocolatey](https://community.chocolatey.org/packages/tablector):

```powershell
choco install tablector
```

Con [Scoop](https://scoop.sh):

```powershell
scoop bucket add tablector https://github.com/SebastianArevalo87/TabLector
scoop install tablector
```

Para actualizar: `choco upgrade tablector` o `scoop update tablector`.

## Android

TabLector para Android está en **prueba cerrada** en Google Play. Google pide 12 testers durante 14 días antes de poder publicarla, así que puedes ayudar:

1. [Únete al grupo de testers](https://groups.google.com/g/tablectortesters) con la misma cuenta de Google que usas en el celular.
2. Abre la [página de prueba de Google Play](https://play.google.com/apps/testing/com.tablector) y pulsa **Convertirse en tester**.
3. Espera unos minutos (a veces unas horas) e instálala desde esa misma página. Requiere Android 8 o superior.

El único permiso que pide es el micrófono, y solo cuando usas algo que escucha lo que tocas, como el afinador. El sonido nunca se graba ni se envía.

## Funciones

- Abre tablaturas **.gp, .gp3, .gp4, .gp5, .gpx** y **MusicXML** (.musicxml, .xml, .mxl): con **Abrir archivo… (Ctrl+O)**, arrastrándolas a la ventana o con doble clic en el archivo. La pantalla de inicio muestra las que abriste hace poco.
- **Reproductor**: reproducir / pausa con la **barra espaciadora**, detener y barra de progreso para saltar.
- **Pistas**: clic para verla, **M** para silenciarla, **S** para escucharla sola y **volumen** propio para cada una.
- **Mástil y teclado**: muestra en un mástil de guitarra (o en un teclado, para piano y otros instrumentos) las notas que van sonando (**F**).
- **Tono**: sube o baja la canción completa de a medio tono (partitura, trastes y sonido) con **Ctrl+↑ / Ctrl+↓**.
- **Mi guitarra**: si está en otra afinación (medio tono abajo, por ejemplo), puedes pedir que una canción suene en tu afinación sin cambiar los trastes. También dices cuántos trastes tiene, para que los ejercicios no pidan otros.
- **Info**: la tonalidad de la canción, las escalas que sirven para improvisar encima, las notas que usa y sus acordes.
- **Práctica**: tempo en **BPM** (de a 1, o escríbelo con un clic), cuenta de entrada y **repetir** un tramo (arrastra sobre los compases para seleccionarlo). Cada tablatura **recuerda** sus volúmenes, ecualizador, tono, tempo y tramo.
- **Metrónomo** que también funciona solo: de 10 a 300 BPM, marcar tempo, cualquier compás con acentos, subdivisiones, compases en silencio, subida gradual del tempo y una aguja que muestra en qué parte del tiempo vas. Con la tablatura sigue su tempo (**M**).
- **Escalas**: 23 escalas en las 12 tonalidades, en el mástil y como tablatura que suena con todas sus posiciones (botón *Practicar escalas* de la pantalla de inicio, o Archivo → *Practicar escalas…*).
- **Afinador**: afina con el micrófono según la afinación de la pista que vas a tocar. Reconoce la cuerda solo, y puedes fijar una cuerda, usar afinaciones predefinidas o cambiar el La de referencia (**T**).
- **Notas del mástil**: entrenador con cuatro modos, incluso tocando con el micrófono (pantalla de inicio, o Archivo → *Aprender las notas del mástil…*).
- **Menú lateral** (se pliega con **Ctrl+B**): tus pistas y todas las herramientas de práctica, con la tarjeta **Hoy** y tu racha de días. En el PC también están en el menú Practicar.
- **Acordes y rasgueo**: diagramas de cualquier acorde, rondas para reconocerlos y armarlos (también con el micrófono), cambios entre acordes con metrónomo y patrones de rasgueo que se abren como tablatura.
- **Barridos (sweep picking)**: arpegios de 3 a 6 cuerdas en cualquier tonalidad, con púa ↓↑ y dedos en el mástil, progresiones, metrónomo que sube solo y el micrófono para saber si vas parejo.
- **Ritmo**: distintas figuras sobre el mismo pulso, y el micrófono te dice si vas a tiempo.
- **Aprender una parte** (**P**): elige unos compases y los repite con la velocidad que sube sola, tu pista al frente y las notas y la escala que usa. La **línea de partes** muestra las secciones (Intro, Estrofa, Solo…) para saltar a cada una.
- **Mi progreso**: tiempo practicado, racha, calendario y mapa del mástil; se puede exportar y volver a cargar.
- **Bajo**: partitura y tablatura juntas en las pistas de bajo, y escalas para bajo de 4 y 5 cuerdas.
- **Sonido**: banco de sonidos realista [GeneralUser GS](https://schristiancollins.com/generaluser.php), uno básico más liviano, o **cualquier .sf2** que descargues. Elige la **salida** (por ejemplo, solo los audífonos) y el **micrófono** en *Sonido*; en la web la salida se elige en Chrome y Edge.
- **Ecualizador** de 5 bandas con ajustes rápidos (*Guitarra al frente*, *Más graves*…) y **volumen general**.
- **Vista**: página u horizontal, partitura + tab / solo tab / solo partitura, y zoom (**Ctrl + / Ctrl −**).
- **Imprimir y exportar**: imprimir o guardar como PDF, y descargar MIDI, audio (.wav) o archivo .gp.
- En **español e inglés**.

## ❤ Apoya el proyecto

TabLector es gratis y lo seguirá siendo. Si te sirve para practicar y quieres apoyar su desarrollo, puedes hacer una donación:

[![Donar con Mercado Pago](https://img.shields.io/badge/Donar-Mercado%20Pago-00B1EA?style=for-the-badge)](https://link.mercadopago.cl/se1sd0ce) [![Donar con Ko-fi](https://img.shields.io/badge/Donar-Ko--fi-FF5E5B?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ko-fi.com/sebastianalonso0893)

¡Gracias! 🎸

## Código fuente

TabLector está construido sobre [alphaTab](https://github.com/CoderLine/alphaTab) y [Electron](https://www.electronjs.org/). Cómo compilarlo y publicar versiones está en [DESARROLLO.md](docs/DESARROLLO.md).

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
