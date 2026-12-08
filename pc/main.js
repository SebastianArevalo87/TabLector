// TabLector — versión PC (Electron)
const { app, BrowserWindow, Menu, dialog, ipcMain, protocol, net, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

const WEB_DIR = path.join(__dirname, 'web');
const DONATE_URL = 'https://link.mercadopago.cl/se1sd0ce';
const RELEASES_URL = 'https://github.com/SebastianArevalo87/TabLector/releases/latest';
const RELEASES_API = 'https://api.github.com/repos/SebastianArevalo87/TabLector/releases/latest';
// La versión portable (un solo .exe) no se puede actualizar sola: solo avisa.
const IS_PORTABLE = !!process.env.PORTABLE_EXECUTABLE_DIR;
let autoUpdater = null;
try { ({ autoUpdater } = require('electron-updater')); } catch { /* sin electron-updater: solo aviso */ }
const EXTS = ['gp', 'gp3', 'gp4', 'gp5', 'gpx', 'musicxml', 'xml', 'mxl'];

// Esquema propio app:// para que alphaTab pueda usar workers y descargar
// los sonidos igual que desde un servidor web, pero con archivos locales.
protocol.registerSchemesAsPrivileged([{
  scheme: 'app',
  privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true }
}]);

let win = null;
let pendingFile = null; // archivo pedido antes de que la ventana esté lista

function fileFromArgs(argv) {
  return argv.slice(app.isPackaged ? 1 : 2)
    .find(a => !a.startsWith('-') && EXTS.includes(path.extname(a).slice(1).toLowerCase()) && fs.existsSync(a)) || null;
}

function readFile(p) {
  return { name: path.basename(p), data: fs.readFileSync(p) };
}

function openPath(p) {
  if (!p) return;
  let file;
  try { file = readFile(p); }
  catch (e) { dialog.showErrorBox('TabLector', 'No se pudo abrir el archivo:\n' + e.message); return; }
  app.addRecentDocument(p);
  if (win && !win.webContents.isLoading()) {
    win.webContents.send('open-file', file);
    if (win.isMinimized()) win.restore();
    win.focus();
  } else {
    pendingFile = file;
  }
}

// Configuración guardada (por ahora, solo el banco de sonidos propio)
const CONFIG = () => path.join(app.getPath('userData'), 'config.json');
function readConfig() { try { return JSON.parse(fs.readFileSync(CONFIG(), 'utf8')); } catch { return {}; } }
function writeConfig(c) { fs.writeFileSync(CONFIG(), JSON.stringify(c, null, 2)); }

async function pickSoundFont() {
  const r = await dialog.showOpenDialog(win, {
    title: 'Elegir banco de sonidos',
    properties: ['openFile'],
    filters: [{ name: 'SoundFont', extensions: ['sf2', 'sf3'] }]
  });
  if (r.canceled || !r.filePaths[0]) return null;
  const p = r.filePaths[0];
  try {
    const f = readFile(p);
    writeConfig({ ...readConfig(), soundFont: p });
    return f;
  } catch (e) { dialog.showErrorBox('TabLector', 'No se pudo leer el banco de sonidos:\n' + e.message); return null; }
}
function savedSoundFont() {
  const p = readConfig().soundFont;
  if (!p) return null;
  try { return readFile(p); } catch { return null; }
}

async function showOpenDialog() {
  const r = await dialog.showOpenDialog(win, {
    title: 'Abrir tablatura',
    properties: ['openFile'],
    filters: [
      { name: 'Tablaturas (.gp, .gp3-5, .gpx, MusicXML)', extensions: EXTS },
      { name: 'Todos los archivos', extensions: ['*'] }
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
  if (!app.isPackaged) return sendUpdate({ status: 'dev' });
  if (IS_PORTABLE || !autoUpdater) {
    try {
      const r = await net.fetch(RELEASES_API, { headers: { 'User-Agent': 'TabLector', Accept: 'application/vnd.github+json' } });
      if (!r.ok) throw new Error('GitHub respondió ' + r.status);
      const v = String((await r.json()).tag_name || '').replace(/^v/, '');
      sendUpdate(isNewer(v, app.getVersion()) ? { status: 'available', version: v, portable: true } : { status: 'none', version: app.getVersion() });
    } catch (e) { sendUpdate({ status: 'error', message: e.message }); }
    return;
  }
  try { await autoUpdater.checkForUpdates(); } catch (e) { sendUpdate({ status: 'error', message: String(e.message || e).split('\n')[0] }); }
}
async function downloadUpdate() {
  if (IS_PORTABLE || !autoUpdater) { shell.openExternal(RELEASES_URL); return; }
  try { await autoUpdater.downloadUpdate(); } catch (e) { sendUpdate({ status: 'error', message: String(e.message || e).split('\n')[0] }); }
}

function buildMenu() {
  const send = (action) => () => win && win.webContents.send('menu', action);
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: 'Archivo', submenu: [
      { label: 'Abrir…', accelerator: 'CmdOrCtrl+O', click: showOpenDialog },
      { type: 'separator' },
      { label: 'Imprimir o guardar como PDF…', accelerator: 'CmdOrCtrl+P', registerAccelerator: false, click: send('print') },
      { label: 'Descargar MIDI…', click: send('midi') },
      { label: 'Exportar audio (WAV)…', click: send('wav') },
      { label: 'Guardar como archivo .gp…', click: send('gp') },
      { type: 'separator' },
      { label: 'Salir', role: 'quit' }
    ] },
    { label: 'Reproducción', submenu: [
      { label: 'Reproducir / Pausa', accelerator: 'Space', registerAccelerator: false, click: send('playPause') },
      { label: 'Detener', accelerator: 'CmdOrCtrl+.', click: send('stop') }
    ] },
    { label: 'Tono', submenu: [
      { label: 'Subir medio tono', accelerator: 'CmdOrCtrl+Up', click: send('toneUp') },
      { label: 'Bajar medio tono', accelerator: 'CmdOrCtrl+Down', click: send('toneDown') },
      { label: 'Tono original', accelerator: 'CmdOrCtrl+0', click: send('toneReset') }
    ] },
    { label: 'Ver', submenu: [
      { label: 'Acercar', accelerator: 'CmdOrCtrl+=', click: send('zoomIn') },
      { label: 'Alejar', accelerator: 'CmdOrCtrl+-', click: send('zoomOut') },
      { type: 'separator' },
      { label: 'Mostrar / ocultar mástil', accelerator: 'F', registerAccelerator: false, click: send('fretboard') },
      { type: 'separator' },
      { label: 'Pantalla completa', role: 'togglefullscreen' },
      { label: 'Herramientas de desarrollo', role: 'toggleDevTools' }
    ] },
    { label: 'Ayuda', submenu: [
      { label: 'Buscar actualizaciones…', click: send('checkUpdates') },
      { label: 'Atajos de teclado', accelerator: 'F1', registerAccelerator: false, click: send('help') },
      { type: 'separator' },
      { label: '❤ Apoyar TabLector…', click: () => shell.openExternal(DONATE_URL) },
      { type: 'separator' },
      { label: 'Sitio de alphaTab', click: () => shell.openExternal('https://alphatab.net') },
      { label: 'Acerca de TabLector', click: () => dialog.showMessageBox(win, {
        buttons: ['Cerrar', '❤ Apoyar el proyecto'], defaultId: 0, cancelId: 0,
        title: 'TabLector', message: 'TabLector ' + app.getVersion(),
        detail: 'Lector y reproductor de tablaturas.\n© 2026 Sebastián Arévalo · Software libre bajo licencia GPL-3.0.\nCódigo original: github.com/SebastianArevalo87/TabLector\n\nUsa alphaTab (MPL-2.0). No está afiliado a Guitar Pro ni a Arobas Music.\n\nTabLector es gratis. Si te sirve, puedes apoyar su desarrollo con una donación.'
      }).then(r => { if (r.response === 1) shell.openExternal(DONATE_URL); }) }
    ] }
  ]));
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
    ipcMain.handle('update-download', downloadUpdate);
    ipcMain.handle('update-install', () => { if (autoUpdater) autoUpdater.quitAndInstall(); });

    const f = fileFromArgs(process.argv);
    if (f) openPath(f);

    buildMenu();
    createWindow();
  });

  app.on('window-all-closed', () => app.quit());
}
