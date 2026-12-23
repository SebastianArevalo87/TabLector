# 🎸 TabLector

**English** · [Español](README.es.md)

[![Latest release](https://img.shields.io/github/v/release/SebastianArevalo87/TabLector?label=version)](https://github.com/SebastianArevalo87/TabLector/releases/latest) [![Downloads](https://img.shields.io/github/downloads/SebastianArevalo87/TabLector/total?label=downloads)](https://github.com/SebastianArevalo87/TabLector/releases) [![Microsoft Store](https://img.shields.io/badge/Microsoft%20Store-get%20it-0078D4?logo=microsoft&logoColor=white)](https://apps.microsoft.com/detail/9PBCPWHNNSST) [![License: GPL-3.0](https://img.shields.io/github/license/SebastianArevalo87/TabLector?label=license)](LICENSE)

A free **tablature** reader and player for **Windows, the web and Android**: it opens your `.gp`, `.gp5`, `.gpx` or MusicXML files, draws them (standard notation + tab) and plays them back with sound, with a cursor that follows the notes. Made for practice: change the speed and the key, loop sections and balance the instruments.

🌐 **Website:** https://sebastianarevalo87.github.io/TabLector/en/ · **[Use it in your browser](https://sebastianarevalo87.github.io/TabLector/app/)** with nothing to install.

<p align="center"><img src="site/img/app-principal-en.webp" alt="TabLector on Windows: tab with the fretboard and the track mixer" width="76%"> <img src="site/img/cel-principal-en.webp" alt="TabLector on an Android phone" width="21%"></p>

## Download (Windows)

**Recommended:** [Get it from the Microsoft Store](https://apps.microsoft.com/detail/9PBCPWHNNSST). It installs and updates like any Store app, without the SmartScreen warning.

### Direct download

Go to **[Releases](https://github.com/SebastianArevalo87/TabLector/releases/latest)** and download one of these files:

| File | What it is |
|---|---|
| `TabLector-Setup-x.y.z.exe` | **Installer**: adds shortcuts, opens tabs with a double click and updates itself |
| `TabLector-Portable-x.y.z.exe` | **Portable**: runs without installing (from a USB stick, for example) |

No internet needed: everything (sounds included) is inside the app.

> Windows may show a SmartScreen warning ("Windows protected your PC") because the app is not signed. Click **More info → Run anyway**.

### With one command

With [Chocolatey](https://community.chocolatey.org/packages/tablector):

```powershell
choco install tablector
```

With [Scoop](https://scoop.sh):

```powershell
scoop bucket add tablector https://github.com/SebastianArevalo87/TabLector
scoop install tablector
```

To update: `choco upgrade tablector` or `scoop update tablector`.

## Android

TabLector for Android is in **closed testing** on Google Play. Google requires 12 testers for 14 days before it can be published, so you can help:

1. [Join the testers group](https://groups.google.com/g/tablectortesters) with the same Google account you use on your phone.
2. Open the [Google Play test page](https://play.google.com/apps/testing/com.tablector) and press **Become a tester**.
3. Wait a few minutes (sometimes a few hours) and install it from that same page. Requires Android 8 or later.

The only permission it asks for is the microphone, and only when you use something that listens to what you play, like the tuner. Sound is never recorded or sent anywhere.

## Features

- Opens **.gp, .gp3, .gp4, .gp5, .gpx** tabs and **MusicXML** (.musicxml, .xml, .mxl): with **Open file… (Ctrl+O)**, by dragging them onto the window or by double-clicking the file. The start screen lists the ones you opened recently.
- **Player**: play / pause with the **space bar**, stop, and a progress bar to jump around.
- **Tracks**: click to view one, **M** to mute it, **S** to solo it, and its own **volume** for each.
- **Fretboard and keyboard**: shows the notes being played on a guitar fretboard (or on a keyboard, for piano and other instruments) (**F**).
- **Key**: move the whole song up or down by half steps (notation, frets and sound) with **Ctrl+↑ / Ctrl+↓**.
- **My guitar**: if it is tuned differently (half a step down, for example), you can have a song play in your tuning without changing the frets. You can also set how many frets it has, so the exercises never ask for more.
- **Info**: the key of the song, the scales that fit to improvise over it, the notes it uses and its chords.
- **Practice**: tempo in **BPM** (1 at a time, or click to type it), count-in and **loop** a section (drag over the bars to select it). Each tab **remembers** its volumes, equalizer, key, tempo and section.
- **Metronome** that also works on its own: 10 to 300 BPM, tap tempo, any time signature with accents, subdivisions, silent bars, gradual tempo increase and a needle that shows where you are within the beat. With a tab it follows the tab's tempo (**M**).
- **Scales**: 23 scales in all 12 keys, on the fretboard and as a playable tab with every position (*Practice scales* button on the start screen, or File → *Practice scales…*).
- **Tuner**: tune with the microphone to the tuning of the track you're about to play. It recognizes the string by itself, and you can pick fixed strings, presets or a custom A4 (**T**).
- **Notes on the neck**: a trainer with four modes, even playing with the microphone (start screen, or File → *Learn the notes on the neck…*).
- **Side menu** (folds away with **Ctrl+B**): your tracks and every practice tool, with the **Today** card and your day streak. On PC they're also in the Practice menu.
- **Chords and strumming**: diagrams for any chord, rounds to recognize and build them (also with the microphone), chord changes with a metronome and strumming patterns that open as a tab.
- **Sweep picking**: 3- to 6-string arpeggios in any key, with ↓↑ picking and fingers on the fretboard, progressions, a metronome that speeds up on its own and the microphone to check you're playing evenly.
- **Rhythm**: different figures over the same pulse, and the microphone tells you if you're in time.
- **Learn a section** (**P**): select some bars and loop them of the song with rising speed, your track up front and the notes and scale it uses. The **section line** shows the song's sections (Intro, Verse, Solo…) to jump to each one.
- **My progress**: time practiced, streak, calendar and a fretboard map; you can export it and load it back.
- **Bass**: notation and tab together on bass tracks, and scales for 4- and 5-string bass.
- **Sound**: realistic [GeneralUser GS](https://schristiancollins.com/generaluser.php) sound bank, a lighter basic one, or **any .sf2** you download. Choose the **output** (only your headphones, for example) and the **microphone** in *Sound*; on the web the output can be chosen in Chrome and Edge.
- 5-band **equalizer** with quick presets (*Guitar up front*, *More bass*…) and **master volume**.
- **View**: page or horizontal, notation + tab / tab only / notation only, and zoom (**Ctrl + / Ctrl −**).
- **Print and export**: print or save as PDF, and download MIDI, audio (.wav) or a .gp file.
- In **English and Spanish**.

## ❤ Support the project

TabLector is free and will stay free. If it helps you practice and you'd like to support its development, you can make a donation:

[![Donate with Ko-fi](https://img.shields.io/badge/Donate-Ko--fi-FF5E5B?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ko-fi.com/sebastianalonso0893) [![Donate with Mercado Pago](https://img.shields.io/badge/Donate-Mercado%20Pago-00B1EA?style=for-the-badge)](https://link.mercadopago.cl/se1sd0ce)

Thank you! 🎸

## Source code

TabLector is built on [alphaTab](https://github.com/CoderLine/alphaTab) and [Electron](https://www.electronjs.org/). How to build it and publish releases is in [DESARROLLO.md](docs/DESARROLLO.md) (in Spanish).

## Licenses and notices

- alphaTab is distributed under the MPL-2.0 license.
- GeneralUser GS is by S. Christian Collins and is included under its license, which allows redistribution.
- Guitar Pro is a registered trademark of Arobas Music. TabLector is an independent project: it can only open that file format and is not affiliated with or endorsed by Arobas Music.
- Only use tabs you have the right to use.

## License

TabLector © 2026 Sebastián Arévalo. It is free software under the **GNU GPL v3.0** license (see [LICENSE](LICENSE)).

You may use, study, modify and share the code, as long as you:

- keep the authorship notice and link to this original repository (https://github.com/SebastianArevalo87/TabLector);
- publish your version with its source code and under the same GPL-3.0 license;
- clearly state what you changed.

The **TabLector** name and logo are not covered by the license: modified versions must use a different name and logo (GPL-3.0, section 7).
