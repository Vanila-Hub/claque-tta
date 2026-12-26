const { contextBridge, ipcRenderer, webUtils } = require('electron')
contextBridge.exposeInMainWorld('claqueta', {
  llamar: async (n, a) => { const r = await ipcRenderer.invoke('llamar', n, a); if (r.error) throw Error(r.error); return r.ok },
  vista: () => ipcRenderer.invoke('vista'), nota: n => ipcRenderer.invoke('nota', n), elegir: q => ipcRenderer.invoke('elegir', q), ensenar: f => ipcRenderer.invoke('ensenar', f), instalarPuente: () => ipcRenderer.invoke('instalarPuente'),
  ruta: f => webUtils.getPathForFile(f), al: (ev, f) => { if (['estado', 'aviso', 'ir', 'exportacion', 'conectado'].includes(ev)) ipcRenderer.on(ev, (_, d) => f(d)) }
})
