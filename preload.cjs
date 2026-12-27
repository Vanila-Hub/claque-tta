const { contextBridge, ipcRenderer, webUtils } = require('electron')
contextBridge.exposeInMainWorld('clipper', {
  llamar: async (n, a) => { const r = await ipcRenderer.invoke('llamar', n, a); if (r.error) throw Error(r.error); return r.ok },
  charla: async (q, a, b) => { const r = await ipcRenderer.invoke('charla', q, a, b); if (r.error) throw Error(r.error); return r.ok }, conexion: async (q, a) => { const r = await ipcRenderer.invoke('conexion', q, a); if (r.error) throw Error(r.error); return r.ok }, skills: async (q, a) => { const r = await ipcRenderer.invoke('skills', q, a); if (r.error) throw Error(r.error); return r.ok }, fuera: q => ipcRenderer.invoke('fuera', q), idioma: q => ipcRenderer.invoke('idioma', q), enlace: u => ipcRenderer.invoke('enlace', u),
  inicio: async (q, a) => { const r = await ipcRenderer.invoke('inicio', q, a); if (r.error) throw Error(r.error); return r.ok },
  publicar: async (q, a, d) => { const r = await ipcRenderer.invoke('publicar', q, a, d); if (r.error) throw Error(r.error); return r.ok },
  vista: () => ipcRenderer.invoke('vista'), nota: n => ipcRenderer.invoke('nota', n), elegir: q => ipcRenderer.invoke('elegir', q), salidas: async (q, a) => { const r = await ipcRenderer.invoke('salidas', q, a); if (r.error) throw Error(r.error); return r.ok },
  ruta: f => webUtils.getPathForFile(f), al: (ev, f) => { if (['estado', 'aviso', 'ir', 'exportacion', 'conectado', 'charla', 'toca', 'revision', 'publicar', 'version'].includes(ev)) ipcRenderer.on(ev, (_, d) => f(d)) }
})
