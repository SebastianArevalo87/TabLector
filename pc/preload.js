// Puente seguro entre la ventana (index.html) y Electron.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('lectorPC', {
  // Archivo con el que se abrió la app (doble clic / "Abrir con"), o null.
  takeInitialFile: () => ipcRenderer.invoke('take-initial-file'),
  openDialog: () => ipcRenderer.invoke('open-dialog'),
  // Banco de sonidos propio (.sf2/.sf3): elegirlo y recordarlo entre sesiones.
  pickSoundFont: () => ipcRenderer.invoke('pick-soundfont'),
  savedSoundFont: () => ipcRenderer.invoke('saved-soundfont'),
  onOpenFile: cb => ipcRenderer.on('open-file', (_e, f) => cb(f)),
  onMenu: cb => ipcRenderer.on('menu', (_e, action) => cb(action)),
  // Qué está activo, para las marcas del menú de la ventana
  menuState: s => ipcRenderer.send('menu-state', s),
  // Actualizaciones desde GitHub Releases
  checkUpdates: () => ipcRenderer.invoke('update-check'),
  // true si es la versión de Microsoft Store (se actualiza sola desde la Store)
  isStore: () => ipcRenderer.invoke('is-store'),
  downloadUpdate: () => ipcRenderer.invoke('update-download'),
  installUpdate: () => ipcRenderer.invoke('update-install'),
  onUpdate: cb => ipcRenderer.on('update', (_e, s) => cb(s)),
  // Tablaturas recientes (pantalla de inicio)
  recentList: () => ipcRenderer.invoke('recent-list'),
  recentAdd: r => ipcRenderer.invoke('recent-add', r),
  recentRemove: id => ipcRenderer.invoke('recent-remove', id),
  recentClear: () => ipcRenderer.invoke('recent-clear'),
  recentOpen: id => ipcRenderer.invoke('recent-open', id),
  // Idioma de los menús
  setLang: l => ipcRenderer.invoke('set-lang', l)
});
