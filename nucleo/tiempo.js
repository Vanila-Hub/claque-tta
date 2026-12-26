// Que se ve en cada instante y donde. Lo comparten la vista previa y la exportacion.
export const EXTIENDE = new Set(['fundido', 'deslizar', 'izquierda', 'subir', 'bajar', 'zoom', 'barrido', 'circulo'])
export const suave = p => { p = Math.min(1, Math.max(0, p)); return p * p * (3 - 2 * p) }
/** Forma de llegar a un fotograma clave: tercer valor de la clave. Sin el, "suave". */
export const CURVAS = { suave, lineal: p => p, entrar: p => p ** 3, salir: p => 1 - (1 - p) ** 3, rebote: p => 1 + 2.7 * (p - 1) ** 3 + 1.7 * (p - 1) ** 2, fija: p => p < 1 ? 0 : 1 }
export const valor = (v, t, d) => {
  if (!Array.isArray(v)) return v ?? d
  if (t <= v[0][0]) return v[0][1]
  for (let i = 1; i < v.length; i++) if (t < v[i][0]) return v[i - 1][1] + (v[i][1] - v[i - 1][1]) * (CURVAS[v[i][2]] ?? suave)((t - v[i - 1][0]) / (v[i][0] - v[i - 1][0]))
  return v.at(-1)[1]
}
/** Segundos de material gastados al llegar al segundo l del clip. La velocidad puede ser un numero o claves [[t, v], ...]. */
export function avance(v, l) {
  if (!Array.isArray(v)) return (v ?? 1) * l
  const G = x => { if (x <= v[0][0]) return (x - v[0][0]) * v[0][1]; let s = 0; for (let i = 1; i < v.length; i++) { const [a, p] = v[i - 1], [b, q] = v[i], D = b - a; if (x < b) { const u = (x - a) / D; return s + D * (p * u + (q - p) * (u ** 3 - u ** 4 / 2)) } s += D * (p + q) / 2 } return s + (x - v.at(-1)[0]) * v.at(-1)[1] }
  return G(l) - G(0)
}
/** Lo contrario: en que segundo del clip se han gastado s segundos de material. */
export function inverso(v, s) { if (!Array.isArray(v)) return s / (v ?? 1); let a = Math.min(0, s * 10) - 1, b = Math.max(0, s * 10) + 1; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (avance(v, m) < s) a = m; else b = m } return (a + b) / 2 }
/** Mueve las claves d segundos (al partir un clip o recortar su principio). */
export const correr = (v, d) => Array.isArray(v) ? v.map(([t, ...r]) => [+(t + d).toFixed(6), ...r]) : v
const RAMPAS = { acelera: [[0, .4], [1, 2]], frena: [[0, 2], [1, .4]], heroe: [[0, 2.4], [.3, 2.4], [.42, .4], [.66, .4], [.78, 2.4]], golpe: [[0, .5], [.45, .5], [.55, 3], [1, 3]] }
/** Rampa que gasta el mismo material en el mismo tiempo: no mueve nada mas del montaje. */
export function rampa(tipo, dur, fuente) { const v = RAMPAS[tipo].map(([t, x]) => [t * dur, x]), k = fuente / avance(v, dur); return v.map(([t, x]) => [+t.toFixed(3), +Math.min(16, Math.max(.1, x * k)).toFixed(4)]) }
export const fin = c => c.inicio + c.dur
export const dePista = (p, id) => p.clips.filter(c => c.pista === id).sort((a, b) => a.inicio - b.inicio)
export const duracion = p => p.clips.reduce((m, c) => Math.max(m, fin(c)), 0)
/** Segundos que un clip sigue vivo bajo la transicion del siguiente. */
export function cola(p, c) { const s = p.clips.find(x => x.pista === c.pista && x.id !== c.id && Math.abs(x.inicio - fin(c)) < 1e-3); return s?.entra && EXTIENDE.has(s.entra.tipo) ? s.entra.dur : 0 }
export const pistas = (p, tipo) => p.pistas.filter(x => x.tipo === tipo && !x.oculta)
export function capas(p, t) {
  const r = []
  for (const k of pistas(p, 'video')) for (const c of dePista(p, k.id)) if (t >= c.inicio - 1e-6 && t < fin(c) + cola(p, c) - 1e-6) r.push(c)
  return r
}
/** Tamano base (0..1 del lienzo -> px) de un medio segun el encaje. */
export function base(p, m, e = {}) {
  const [l = 0, a = 0, r = 0, b = 0] = e.recorte ?? [], g = Math.abs(e.rotar ?? 0) % 180 === 90, w0 = g ? m.alto : m.ancho, h0 = g ? m.ancho : m.alto, w = w0 * (1 - l - r), h = h0 * (1 - a - b)
  const s = e.modo === 'contener' ? Math.min(p.ancho / w, p.alto / h) : Math.max(p.ancho / w, p.alto / h); return { w: w * s, h: h * s, s }
}
/** Ids que menciona una lista de operaciones. */
export const tocados = ops => ops.flatMap(o => o.op === 'quitar' ? [] : [o.id, ...(o.ids ?? [])]).filter(x => typeof x === 'string')
