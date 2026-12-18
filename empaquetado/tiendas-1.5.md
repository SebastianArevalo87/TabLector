# TabLector 1.5: textos y archivos para las tiendas

Todo lo que hay que pegar o subir en Microsoft Store (Partner Center) y Google Play (Play Console) para la versión 1.5.0. Las notas completas del Release están en [notas-de-version/v1.5.0.md](../docs/notas-de-version/v1.5.0.md).

## Archivos

| Tienda | Archivo | De dónde sale |
|---|---|---|
| Microsoft Store | `TabLector-Store-1.5.0.appx` | `cd pc && npm run dist:store` (queda en `pc/dist/`), o Actions → **Microsoft Store** → Run workflow con versión `1.5.0` |
| Google Play | `TabLector-1.5.0.aab` | Actions → **Android**, que corre solo al subir la etiqueta `v1.5.0` (artefacto del run) |
| Google Play (probar antes) | `TabLector-1.5.0-prueba.apk` | El mismo run de Android |
| Las dos | Capturas nuevas | `empaquetado/microsoft-store/capturas/` (las que empiezan con `15-`), 1920×1080 |

## Microsoft Store

### Novedades de esta versión (es-ES / es-419)

```
Novedades de la 1.5:
• Menú Practicar con todas las herramientas y la tarjeta Hoy con tu racha de días.
• Acordes y rasgueo: diagramas de cualquier acorde, rondas para reconocerlos (también con el micrófono), cambios con metrónomo y patrones de rasgueo.
• Barridos (sweep picking): arpegios de 3 a 6 cuerdas con púa ↓↑, dedos en el mástil y un metrónomo que sube solo.
• Ritmo: negras, corcheas, tresillos y más sobre el mismo pulso; el micrófono te dice si vas a tiempo.
• Aprender una parte (tecla P): repite el solo o el coro con la velocidad que sube sola y tu pista al frente.
• Línea de partes para saltar a la Intro, la Estrofa o el Solo.
• Mi progreso: tiempo practicado, racha, calendario y mapa del mástil.
• Bajo: partitura y tablatura juntas, y escalas para 4 y 5 cuerdas.
```

### What's new in this version (en-US)

```
New in 1.5:
• Practice menu with every tool and a Today card with your day streak.
• Chords and strumming: diagrams for any chord, rounds to recognize them (also with the microphone), chord changes with a metronome and strumming patterns.
• Sweep picking: 3- to 6-string arpeggios with ↓↑ picking, fingers on the fretboard and a metronome that speeds up on its own.
• Rhythm: quarters, eighths, triplets and more over the same pulse; the microphone tells you if you're in time.
• Learn a section (P key): loop the solo or the chorus with rising speed and your track up front.
• Section line to jump to the Intro, the Verse or the Solo.
• My progress: time practiced, streak, calendar and a fretboard map.
• Bass: notation and tab together, and scales for 4- and 5-string bass.
```

### Funciones del producto (agregar a la lista que ya tienes)

Español:
```
Acordes y rasgueo: diagramas, práctica con micrófono, cambios y rasgueos
Barridos (sweep picking) con púa ↓↑ y metrónomo que sube solo
Ritmo: figuras sobre el mismo pulso y «¿Voy a tiempo?» con el micrófono
Aprender una parte: repite un tramo con la velocidad que sube sola
Mi progreso: tiempo practicado, racha y calendario
```

English:
```
Chords and strumming: diagrams, mic practice, chord changes and strumming
Sweep picking with ↓↑ picking and a metronome that speeds up on its own
Rhythm: figures over the same pulse and "Am I in time?" with the microphone
Learn a section: loop a range with rising speed
My progress: time practiced, streak and calendar
```

### Capturas sugeridas (en este orden)

1. `15-es-cancion` / `15-en-cancion`: una canción sonando con el mástil.
2. `15-es-acordes` / `15-en-acordes`
3. `15-es-parte` / `15-en-parte`: Aprender una parte.
4. `15-es-barridos` / `15-en-barridos`
5. `15-es-ritmo` / `15-en-ritmo`
6. `15-es-progreso` / `15-en-progreso`
7. `15-es-inicio` / `15-en-inicio`: el menú Practicar con la tarjeta Hoy.

Después siguen las que ya tienes (ecualizador, afinador, hoja clara).

## Google Play

### Notas de la versión (máx. 500 caracteres por idioma)

Se pegan en Play Console con las etiquetas de idioma, tal cual:

```
<es-419>
Novedades de la 1.5:
• Menú Practicar con la tarjeta Hoy y tu racha
• Acordes y rasgueo, con el micrófono
• Barridos (sweep picking) con metrónomo que sube solo
• Ritmo: ¿vas a tiempo?
• Aprender una parte: repite el solo con la velocidad que sube sola
• Mi progreso: tiempo, racha y calendario
• Bajo: partitura y tab juntas, y escalas de 4 y 5 cuerdas
</es-419>
<en-US>
New in 1.5:
• Practice menu with a Today card and your streak
• Chords and strumming, with the microphone
• Sweep picking with a metronome that speeds up
• Rhythm: are you in time?
• Learn a section: loop the solo with rising speed
• My progress: time, streak and calendar
• Bass: notation and tab together, and 4- and 5-string scales
</en-US>
```

Si tu ficha de Play usa `es-ES` en vez de `es-419`, cambia la etiqueta (o pon el mismo texto en las dos).

### Descripción breve (máx. 80 caracteres), si quieres renovarla

- es: `Lee y escucha tablaturas .gp y practica acordes, escalas, ritmo y barridos.` (77)
- en: `Read and play .gp tabs and practice chords, scales, rhythm and sweep picking.` (78)
