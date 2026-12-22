// TabLector — versión PC (Electron)
const { app, BrowserWindow, Menu, dialog, ipcMain, protocol, net, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

const WEB_DIR = path.join(__dirname, 'web');
const DONATE_URL = 'https://link.mercadopago.cl/se1sd0ce';
const DONATE_URL_EN = 'https://ko-fi.com/sebastianalonso0893';
const RELEASES_URL = 'https://github.com/SebastianArevalo87/TabLector/releases/latest';
const RELEASES_API = 'https://api.github.com/repos/SebastianArevalo87/TabLector/releases/latest';
// La versión portable (un solo .exe) no se puede actualizar sola: solo avisa.
// Lo mismo si la instaló Scoop: se actualiza con `scoop update tablector`.
const IS_PORTABLE = !!process.env.PORTABLE_EXECUTABLE_DIR || /[\\/]scoop[\\/]apps[\\/]/i.test(process.execPath);
// Instalada desde Microsoft Store (paquete MSIX): la Store se encarga de
// actualizarla, así que no se busca ni se descarga nada desde GitHub.
const IS_STORE = !!process.windowsStore;
let autoUpdater = null;
if (!IS_STORE) {
  try { ({ autoUpdater } = require('electron-updater')); } catch { /* sin electron-updater: solo aviso */ }
}
const EXTS = ['gp', 'gp3', 'gp4', 'gp5', 'gpx', 'musicxml', 'xml', 'mxl'];

// Esquema propio app:// para que alphaTab pueda usar workers y descargar
// los sonidos igual que desde un servidor web, pero con archivos locales.
protocol.registerSchemesAsPrivileged([{
  scheme: 'app',
  privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true }
}]);

let win = null;
// Idioma de menús y diálogos: lo elige la ventana (o el del sistema la primera vez).
let lang = 'es';
const L = (es, en) => lang === 'en' ? en : es;
const donateUrl = () => lang === 'en' ? DONATE_URL_EN : DONATE_URL;
let pendingFile = null; // archivo pedido antes de que la ventana esté lista

function fileFromArgs(argv) {
  return argv.slice(app.isPackaged ? 1 : 2)
    .find(a => !a.startsWith('-') && EXTS.includes(path.extname(a).slice(1).toLowerCase()) && fs.existsSync(a)) || null;
}

function readFile(p) {
  return { name: path.basename(p), path: p, data: fs.readFileSync(p) };
}

function openPath(p) {
  if (!p) return;
  let file;
  try { file = readFile(p); }
  catch (e) { dialog.showErrorBox('TabLector', L('No se pudo abrir el archivo:\n', 'Could not open the file:\n') + e.message); return false; }
  app.addRecentDocument(p);
  if (win && !win.webContents.isLoading()) {
    win.webContents.send('open-file', file);
    if (win.isMinimized()) win.restore();
    win.focus();
  } else {
    pendingFile = file;
  }
  return true;
}

// Configuración guardada (por ahora, solo el banco de sonidos propio)
const CONFIG = () => path.join(app.getPath('userData'), 'config.json');
function readConfig() { try { return JSON.parse(fs.readFileSync(CONFIG(), 'utf8')); } catch { return {}; } }
function writeConfig(c) { fs.writeFileSync(CONFIG(), JSON.stringify(c, null, 2)); }

async function pickSoundFont() {
  const r = await dialog.showOpenDialog(win, {
    title: L('Elegir banco de sonidos', 'Choose a sound bank'),
    properties: ['openFile'],
    filters: [{ name: 'SoundFont', extensions: ['sf2', 'sf3'] }]
  });
  if (r.canceled || !r.filePaths[0]) return null;
  const p = r.filePaths[0];
  try {
    const f = readFile(p);
    writeConfig({ ...readConfig(), soundFont: p });
    return f;
  } catch (e) { dialog.showErrorBox('TabLector', L('No se pudo leer el banco de sonidos:\n', 'Could not read the sound bank:\n') + e.message); return null; }
}
function savedSoundFont() {
  const p = readConfig().soundFont;
  if (!p) return null;
  try { return readFile(p); } catch { return null; }
}

async function showOpenDialog() {
  const r = await dialog.showOpenDialog(win, {
    title: L('Abrir tablatura', 'Open tab'),
    properties: ['openFile'],
    filters: [
      { name: L('Tablaturas', 'Tabs') + ' (.gp, .gp3-5, .gpx, MusicXML)', extensions: EXTS },
      { name: L('Todos los archivos', 'All files'), extensions: ['*'] }
    ]
  });
  if (!r.canceled && r.filePaths[0]) openPath(r.filePaths[0]);
}

// ---------- actualizaciones (GitHub Releases) ----------
function sendUpdate(state) { if (win) win.webContents.send('update', state); }
function isNewer(a, b) {
  const pa = String(a).split('.').map(n => parseInt(n, 10) || 0), pb = String(b).split('.').map(n => parseInt(n, 10) || 0);
  for (let i = 0; i < 3; i++) { if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) > (pb[i] || 0); }
  return false;
}
if (autoUpdater) {
  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.on('update-available', i => sendUpdate({ status: 'available', version: i.version, portable: false }));
  autoUpdater.on('update-not-available', () => sendUpdate({ status: 'none', version: app.getVersion() }));
  autoUpdater.on('download-progress', p => sendUpdate({ status: 'downloading', percent: Math.round(p.percent) }));
  autoUpdater.on('update-downloaded', i => sendUpdate({ status: 'ready', version: i.version }));
  autoUpdater.on('error', e => sendUpdate({ status: 'error', message: String((e && e.message) || e).split('\n')[0] }));
}
async function checkUpdates() {
  if (IS_STORE) return; // las actualiza Microsoft Store
  if (!app.isPackaged) return sendUpdate({ status: 'dev' });
  if (IS_PORTABLE || !autoUpdater) {
    try {
      const r = await net.fetch(RELEASES_API, { headers: { 'User-Agent': 'TabLector', Accept: 'application/vnd.github+json' } });
      if (!r.ok) throw new Error('GitHub ' + r.status);
      const v = String((await r.json()).tag_name || '').replace(/^v/, '');
      sendUpdate(isNewer(v, app.getVersion()) ? { status: 'available', version: v, portable: true } : { status: 'none', version: app.getVersion() });
    } catch (e) { sendUpdate({ status: 'error', message: e.message }); }
    return;
  }
  try { await autoUpdater.checkForUpdates(); } catch (e) { sendUpdate({ status: 'error', message: String(e.message || e).split('\n')[0] }); }
}
async function downloadUpdate() {
  if (IS_STORE) return;
  if (IS_PORTABLE || !autoUpdater) { shell.openExternal(RELEASES_URL); return; }
  try { await autoUpdater.downloadUpdate(); } catch (e) { sendUpdate({ status: 'error', message: String(e.message || e).split('\n')[0] }); }
}

// Lo que la ventana informa para las marcas del menú y lo que necesita una canción abierta.
let menuState = { song: false, tunings: [] };
const NEEDS_SONG = ['print', 'midi', 'wav', 'gp', 'playPause', 'stop', 'loop', 'faster', 'slower', 'learn', 'toneUp', 'toneDown', 'toneReset', 'viewOpts', 'info'];
function syncMenu() {
  const menu = Menu.getApplicationMenu(); if (!menu) return;
  const set = (id, k, v) => { const it = menu.getMenuItemById(id); if (it) it[k] = v; };
  NEEDS_SONG.forEach(id => set(id, 'enabled', !!menuState.song));
  ['loop', 'countin', 'metroTab', 'fretboard'].forEach(id => set(id, 'checked', !!menuState[id]));
  ['stave', 'layout', 'paper', 'myTun'].forEach(k => set(k + ':' + menuState[k], 'checked', true));
}
function recentItems() {
  const list = (readConfig().recent || []).filter(e => fs.existsSync(e.path)).slice(0, 10);
  if (!list.length) return [{ label: L('No hay tablaturas recientes', 'No recent tabs'), enabled: false }];
  return list.map(e => ({ label: ([e.title, e.artist].filter(Boolean).join(' – ') || e.name).replace(/&/g, '&&'), click: () => openPath(e.path) }));
}

function buildMenu() {
  const send = (action) => () => win && win.webContents.send('menu', action);
  const item = (action, es, en, more) => ({ id: action, label: L(es, en), click: send(action), ...more });
  const key = accelerator => ({ accelerator, registerAccelerator: false }); // la tecla la maneja la ventana
  const check = (action, es, en, more) => item(action, es, en, { type: 'checkbox', ...more });
  const radio = (action, es, en) => item(action, es, en, { type: 'radio' });
  const sep = { type: 'separator' };
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: L('Archivo', 'File'), submenu: [
      { label: L('Abrir…', 'Open…'), accelerator: 'CmdOrCtrl+O', click: showOpenDialog },
      { label: L('Abrir reciente', 'Open recent'), submenu: recentItems() },
      item('home', 'Inicio', 'Home'),
      sep,
      item('print', 'Imprimir o guardar como PDF…', 'Print or save as PDF…', key('CmdOrCtrl+P')),
      item('midi', 'Descargar MIDI…', 'Download MIDI…'),
      item('wav', 'Exportar audio (WAV)…', 'Export audio (WAV)…'),
      item('gp', 'Guardar como archivo .gp…', 'Save as .gp file…'),
      sep,
      { label: L('Salir', 'Exit'), role: 'quit' }
    ] },
    { label: L('Reproducción', 'Playback'), submenu: [
      item('playPause', 'Reproducir / Pausa', 'Play / Pause', key('Space')),
      item('stop', 'Detener', 'Stop', { accelerator: 'CmdOrCtrl+.' }),
      sep,
      item('faster', 'Más rápido (5 BPM)', 'Faster (5 BPM)', key('Plus')),
      item('slower', 'Más lento (5 BPM)', 'Slower (5 BPM)', key('-')),
      sep,
      check('loop', 'Repetir', 'Loop', key('L')),
      check('countin', 'Cuenta antes de empezar', 'Count-in', key('C')),
      check('metroTab', 'Metrónomo con la tablatura', 'Metronome with the tab', key('M')),
      sep,
      item('learn', 'Aprender una parte…', 'Learn a section…', key('P'))
    ] },
    { label: L('Afinación', 'Tuning'), submenu: [
      { label: L('Mi guitarra está en', 'My guitar is in'), submenu: menuState.tunings.length
        ? menuState.tunings.map(([v, label]) => ({ id: 'myTun:' + v, label, type: 'radio', click: send('myTun:' + v) }))
        : [{ label: '…', enabled: false }] },
      sep,
      { label: L('Cambiar el tono (mueve los trastes)', 'Change the key (moves the frets)'), enabled: false },
      item('toneUp', 'Subir medio tono', 'Up a half step', { accelerator: 'CmdOrCtrl+Up' }),
      item('toneDown', 'Bajar medio tono', 'Down a half step', { accelerator: 'CmdOrCtrl+Down' }),
      item('toneReset', 'Tono original', 'Original key', { accelerator: 'CmdOrCtrl+0' })
    ] },
    { label: L('Practicar', 'Practice'), submenu: [
      item('tool:scales', 'Escalas', 'Scales'),
      item('tool:chords', 'Acordes y rasgueo', 'Chords and strumming'),
      item('tool:sweep', 'Barridos', 'Sweep picking'),
      item('tool:notes', 'Notas del mástil', 'Notes on the neck'),
      item('tool:rhythm', 'Ritmo', 'Rhythm'),
      sep,
      item('tool:tuner', 'Afinador', 'Tuner', key('T')),
      item('tool:metro', 'Metrónomo', 'Metronome'),
      sep,
      item('tool:progress', 'Mi progreso', 'My progress')
    ] },
    { label: L('Ver', 'View'), submenu: [
      radio('stave:default', 'Partitura y tablatura', 'Score and tab'),
      radio('stave:tab', 'Solo tablatura', 'Tab only'),
      radio('stave:score', 'Solo partitura', 'Score only'),
      sep,
      radio('layout:page', 'Avanza hacia abajo', 'Down the page'),
      radio('layout:horizontal', 'Avanza hacia el lado', 'Sideways'),
      sep,
      radio('paper:dark', 'Hoja oscura', 'Dark sheet'),
      radio('paper:light', 'Hoja clara', 'Light sheet'),
      sep,
      item('zoomIn', 'Acercar', 'Zoom in', { accelerator: 'CmdOrCtrl+=' }),
      item('zoomOut', 'Alejar', 'Zoom out', { accelerator: 'CmdOrCtrl+-' }),
      item('viewOpts', 'Más opciones de vista…', 'More view options…'),
      item('info', 'Información de la tablatura', 'About this tab', key('I')),
      sep,
      check('fretboard', 'Mástil', 'Fretboard', key('F')),
      sep,
      { label: L('Idioma', 'Language'), submenu: [
        { label: 'Español', type: 'radio', checked: lang === 'es', click: send('lang-es') },
        { label: 'English', type: 'radio', checked: lang === 'en', click: send('lang-en') }
      ] },
      { label: L('Pantalla completa', 'Full screen'), role: 'togglefullscreen' },
      // solo al ejecutarla desde el código
      ...(app.isPackaged ? [] : [{ label: L('Herramientas de desarrollo', 'Developer tools'), role: 'toggleDevTools' }])
    ] },
    { label: L('Ayuda', 'Help'), submenu: [
      ...(IS_STORE ? [] : [{ label: L('Buscar actualizaciones…', 'Check for updates…'), click: send('checkUpdates') }]),
      { label: L('Atajos de teclado', 'Keyboard shortcuts'), accelerator: 'F1', registerAccelerator: false, click: send('help') },
      { type: 'separator' },
      { label: L('❤ Apoyar TabLector…', '❤ Support TabLector…'), click: () => shell.openExternal(donateUrl()) },
      { type: 'separator' },
      { label: L('Sitio de alphaTab', 'alphaTab website'), click: () => shell.openExternal('https://alphatab.net') },
      { label: L('Acerca de TabLector', 'About TabLector'), click: () => dialog.showMessageBox(win, {
        buttons: [L('Cerrar', 'Close'), L('❤ Apoyar el proyecto', '❤ Support the project')], defaultId: 0, cancelId: 0,
        title: 'TabLector', message: 'TabLector ' + app.getVersion(),
        detail: L('Lector y reproductor de tablaturas.\n© 2026 Sebastián Arévalo · Software libre bajo licencia GPL-3.0.\nCódigo original: github.com/SebastianArevalo87/TabLector\n\nUsa alphaTab (MPL-2.0). No está afiliado a Guitar Pro ni a Arobas Music.\n\nTabLector es gratis. Si te sirve, puedes apoyar su desarrollo con una donación.',
          'Tab reader and player.\n© 2026 Sebastián Arévalo · Free software under the GPL-3.0 license.\nOriginal code: github.com/SebastianArevalo87/TabLector\n\nUses alphaTab (MPL-2.0). Not affiliated with Guitar Pro or Arobas Music.\n\nTabLector is free. If it helps you, you can support its development with a donation.')
      }).then(r => { if (r.response === 1) shell.openExternal(donateUrl()); }) }
    ] }
  ]));
  syncMenu();
}

function createWindow() {
  win = new BrowserWindow({
    width: 1280, height: 860, minWidth: 720, minHeight: 480,
    backgroundColor: '#16181d',
    title: 'TabLector',
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false
    }
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    // ventana en blanco que alphaTab usa para imprimir
    if (url === '' || url === 'about:blank') return { action: 'allow', overrideBrowserWindowOptions: { width: 900, height: 700, autoHideMenuBar: true } };
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', e => e.preventDefault());
  win.loadURL('app://lector/index.html');
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  // Si ya está abierta y se hace doble clic en otro archivo, se abre en la misma ventana.
  app.on('second-instance', (_e, argv) => {
    const f = fileFromArgs(argv);
    if (f) openPath(f);
    else if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
  });
  app.on('open-file', (e, p) => { e.preventDefault(); openPath(p); }); // macOS

  app.whenReady().then(() => {
    protocol.handle('app', req => {
      const rel = decodeURIComponent(new URL(req.url).pathname).replace(/^\/+/, '');
      const full = path.normalize(path.join(WEB_DIR, rel));
      if (!full.startsWith(WEB_DIR + path.sep)) return new Response('Prohibido', { status: 403 });
      return net.fetch(pathToFileURL(full).toString());
    });

    ipcMain.handle('take-initial-file', () => { const f = pendingFile; pendingFile = null; return f; });
    ipcMain.handle('open-dialog', showOpenDialog);
    ipcMain.handle('pick-soundfont', pickSoundFont);
    ipcMain.handle('saved-soundfont', savedSoundFont);
    ipcMain.handle('update-check', checkUpdates);
    ipcMain.handle('is-store', () => IS_STORE);
    ipcMain.handle('update-download', downloadUpdate);
    // tablaturas recientes (pantalla de inicio)
    const RECENT_MAX = 12;
    ipcMain.handle('recent-list', () => (readConfig().recent || []).map(e => ({ ...e, id: e.path, exists: fs.existsSync(e.path) })));
    ipcMain.handle('recent-add', (_e, r) => {
      if (!r || !r.path) return;
      const c = readConfig();
      c.recent = [{ path: r.path, name: r.name || path.basename(r.path), title: r.title || '', artist: r.artist || '', time: Date.now() },
        ...(c.recent || []).filter(x => x.path !== r.path)].slice(0, RECENT_MAX);
      writeConfig(c); buildMenu();
    });
    ipcMain.handle('recent-remove', (_e, id) => { const c = readConfig(); c.recent = (c.recent || []).filter(x => x.path !== id); writeConfig(c); buildMenu(); });
    ipcMain.handle('recent-clear', () => { const c = readConfig(); c.recent = []; writeConfig(c); app.clearRecentDocuments(); buildMenu(); });
    ipcMain.handle('recent-open', (_e, id) => fs.existsSync(id) ? openPath(id) === true : false);
    ipcMain.handle('set-lang', (_e, l) => {
      const v = l === 'en' ? 'en' : 'es';
      if (v === lang) return;
      lang = v; writeConfig({ ...readConfig(), lang }); buildMenu();
    });
    ipcMain.on('menu-state', (_e, s) => {
      if (!s || !Array.isArray(s.tunings)) return;
      const rebuild = JSON.stringify(s.tunings) !== JSON.stringify(menuState.tunings);
      menuState = s;
      if (rebuild) buildMenu(); else syncMenu();
    });
    ipcMain.handle('update-install', () => { if (autoUpdater && !IS_STORE) autoUpdater.quitAndInstall(); });

    const f = fileFromArgs(process.argv);
    if (f) openPath(f);

    lang = readConfig().lang || (app.getLocale().toLowerCase().startsWith('es') ? 'es' : 'en');
    buildMenu();
    createWindow();
  });

  app.on('window-all-closed', () => app.quit());
}
