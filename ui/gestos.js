// Editar con el raton en la linea de tiempo: mover, recortar por los bordes, partir y ordenar.
// Las cuentas (moverOps, recortar) no tocan la pantalla, para poder probarlas aparte.
import { tx } from '../nucleo/idioma.js'
import { avance, correr, dePista, fin, inverso } from '../nucleo/tiempo.js'
const CERCA = 1e-3
/** Operaciones para dejar un clip en otro sitio. Si cae encima de otro, le hace hueco y ordena la pista. */
export function moverOps(p, c, ini, pista = c.pista) {
  const f = x => Math.round(x * p.fps) / p.fps, otra = pista !== c.pista; ini = Math.max(0, f(ini))
  const L = dePista(p, pista).filter(o => o.id !== c.id), grafico = p.pistas.find(k => k.id === pista)?.tipo === 'grafico'
  if (grafico || !L.some(o => ini < fin(o) - CERCA && ini + c.dur > o.inicio + CERCA)) return !otra && Math.abs(ini - c.inicio) < CERCA ? [] : [{ op: 'cambiar', id: c.id, inicio: ini, ...(otra && { pista }) }]
  const pos = new Map(L.map(o => [o.id, o.inicio])), pegado = !otra && L.some(o => Math.abs(o.inicio - fin(c)) < CERCA)
  if (pegado) for (const o of L) if (o.inicio >= fin(c) - CERCA) pos.set(o.id, o.inicio - c.dur) // cierra el hueco que deja
  const i = L.filter(o => o.inicio + o.dur / 2 < ini + c.dur / 2).length, orden = [...L.slice(0, i), c, ...L.slice(i)]; let t = 0; const ops = []
  for (const o of orden) {
    const quiere = o === c ? Math.min(ini, L[i] ? pos.get(L[i].id) : ini) : pos.get(o.id), a = f(Math.max(t, quiere)); t = a + o.dur
    if (Math.abs(a - o.inicio) > CERCA || (o === c && otra)) ops.push({ op: 'cambiar', id: o.id, inicio: a, ...(o === c && otra && { pista }) })
  }
  return ops
}
/** Nuevo inicio, duracion y punto de entrada al tirar de un borde hasta el segundo x. */
export function recortar(p, c, lado, x) {
  const m = c.medio && p.medios[c.medio], v = c.velocidad, libre = !m || m.tipo === 'imagen', min = 2 / p.fps, f = s => Math.round(s * p.fps) / p.fps, L = p.pistas.find(k => k.id === c.pista)?.tipo === 'grafico' ? [] : dePista(p, c.pista).filter(o => o.id !== c.id)
  if (lado === 'izq') {
    const antes = Math.max(0, ...L.filter(o => fin(o) <= c.inicio + CERCA).map(fin)), tope = libre ? 0 : c.inicio + inverso(v, -(c.desde ?? 0)), a = Math.max(antes, Math.ceil(tope * p.fps - 1e-6) / p.fps, Math.min(fin(c) - min, f(x))), d = a - c.inicio
    return { inicio: a, dur: c.dur - d, ...(!libre && { desde: Math.max(0, (c.desde ?? 0) + avance(v, d)), ...(Array.isArray(v) && { velocidad: correr(v, -d) }) }) }
  }
  const sig = Math.min(Infinity, ...L.filter(o => o.inicio >= fin(c) - CERCA).map(o => o.inicio)), tope = libre ? Infinity : c.inicio + Math.floor(inverso(v, m.dur - (c.desde ?? 0)) * p.fps + 1e-6) / p.fps
  return { inicio: c.inicio, dur: Math.max(min, Math.min(sig, tope, f(x)) - c.inicio) }
}
/** Pone los gestos en la linea de tiempo. x: lo que hace falta de la ventana. */
export function gestos(x) {
  const R = x.rollo, sobre = e => { const r = x.pistas.getBoundingClientRect(); return [(e.clientX - r.left) / x.pps(), e.clientY] }
  const pega = (s, c) => { const M = [0, x.t(), ...x.p().clips.filter(o => o.id !== c.id).flatMap(o => [o.inicio, fin(o)])]; let m = s, d = 8 / x.pps(); for (const q of M) if (Math.abs(q - s) < d) { d = Math.abs(q - s); m = q } return m }
  R.addEventListener('pointerdown', e => {
    if (e.button || e.target.closest('button') || (e.target === R && e.offsetY > R.clientHeight)) return
    const b = e.target.closest('.clip'), c = b && x.p().clips.find(q => q.id === b.dataset.id), [s0] = sobre(e); R.setPointerCapture(e.pointerId)
    if (!c) { const va = q => x.ir(sobre(q)[0]); va(e); R.onpointermove = va; R.onpointerup = R.onpointercancel = () => { R.onpointermove = R.onpointerup = R.onpointercancel = null }; return }
    const r = b.getBoundingClientRect(), borde = r.width < 24 ? 0 : Math.min(9, r.width / 4), lado = e.clientX - r.left < borde && c.tipo !== 'subtitulos' ? 'izq' : r.right - e.clientX < borde ? 'der' : null; let movido = false, fila = c.pista, ini = c.inicio, corte = null
    R.onpointermove = q => {
      if (!movido && Math.abs(q.clientX - e.clientX) < 4 && Math.abs(q.clientY - e.clientY) < 6) return; if (!movido) { movido = true; x.para(); b.classList.add('lleva') } const [s, y] = sobre(q)
      if (lado) { corte = recortar(x.p(), c, lado, pega(lado === 'izq' ? s : s, c)); b.style.left = corte.inicio * x.pps() + 'px'; b.style.width = Math.max(2, corte.dur * x.pps()) + 'px'; x.dice(`${corte.dur.toFixed(2)} s`); return }
      ini = Math.max(0, c.inicio + s - s0); const a = pega(ini, c), z = pega(ini + c.dur, c) - c.dur; ini = Math.max(0, Math.abs(a - ini) > 1e-9 ? a : z)
      const d = [...x.pistas.children].find(k => { const g = k.getBoundingClientRect(); return y >= g.top && y < g.bottom + 2 }), tipo = id => x.p().pistas.find(k => k.id === id)?.tipo; if (d && tipo(d.dataset.pista) === tipo(c.pista)) fila = d.dataset.pista
      const casa = [...x.pistas.children].find(k => k.dataset.pista === fila); b.style.left = ini * x.pps() + 'px'; b.style.transform = casa ? `translateY(${casa.offsetTop - b.parentElement.offsetTop}px)` : ''
    }
    const suelta = () => { R.onpointermove = R.onpointerup = R.onpointercancel = null; b.classList.remove('lleva'); b.style.transform = '' }
    R.onpointercancel = () => { suelta(); x.repinta() }
    R.onpointerup = async () => {
      suelta(); if (!movido) { x.elige(c.id); return x.ir(s0) }
      const p = x.p(), ops = lado ? (corte && Math.abs(corte.dur - c.dur) > CERCA ? [{ op: 'cambiar', id: c.id, ...corte }] : []) : moverOps(p, c, ini, fila); if (ops.length) await x.edita(ops, `${lado ? tx('Recortar') : tx('Mover')} ${x.nombre(c)}`.slice(0, 60)); x.repinta()
    }
  })
  R.addEventListener('pointermove', e => { if (R.onpointermove) return; const b = e.target.closest?.('.clip'); if (!b) return; const r = b.getBoundingClientRect(), z = r.width < 24 ? 0 : Math.min(9, r.width / 4); b.style.cursor = e.clientX - r.left < z && !b.classList.contains('k-subs') || r.right - e.clientX < z ? 'ew-resize' : 'grab' })
}
