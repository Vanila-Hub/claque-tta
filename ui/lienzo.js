import { cargaMundo, Graficos } from './graficos.js'
const g = new Graficos(document.getElementById('r')); await Promise.all([...document.fonts].map(f => f.load().catch(() => {})))
window.poner = async (p, k) => { if (p.clips.some(c => c.mundo)) await cargaMundo(); g.k = k; g.proyecto(p); g.raiz.style.transform = `scale(${k})`; await document.fonts.ready; return 1 }
window.pintar = t => g.pintar(t); window.repintar = async t => { for (const m of g.mapa.values()) if (m.cv) m.q = null; const k = g.pintar(t); await new Promise(r => setTimeout(r, 80)); return k }; window.medir = () => g.medidas(); window.lista = true
