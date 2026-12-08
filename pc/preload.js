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
  // Actualizaciones desde GitHub Releases
  checkUpdates: () => ipcRenderer.invoke('update-check'),
  downloadUpdate: () => ipcRenderer.invoke('update-download'),
  installUpdate: () => ipcRenderer.invoke('update-install'),
  onUpdate: cb => ipcRenderer.on('update', (_e, s) => cb(s))
});
