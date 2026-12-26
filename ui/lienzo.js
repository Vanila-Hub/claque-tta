import { Graficos } from './graficos.js'
const g = new Graficos(document.getElementById('r')); await Promise.all([...document.fonts].map(f => f.load().catch(() => {})))
window.poner = (p, k) => { g.proyecto(p); g.raiz.style.transform = `scale(${k})`; return document.fonts.ready.then(() => 1) }
window.pintar = t => g.pintar(t); window.medir = () => g.medidas(); window.lista = true
