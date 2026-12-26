// Que se ve en cada instante y donde. Lo comparten la vista previa y la exportacion.
export const EXTIENDE = new Set(['fundido', 'deslizar', 'izquierda', 'subir', 'bajar', 'zoom', 'barrido', 'circulo'])
export const suave = p => { p = Math.min(1, Math.max(0, p)); return p * p * (3 - 2 * p) }
export const valor = (v, t, d) => {
  if (!Array.isArray(v)) return v ?? d
  if (t <= v[0][0]) return v[0][1]
  for (let i = 1; i < v.length; i++) if (t < v[i][0]) return v[i - 1][1] + (v[i][1] - v[i - 1][1]) * suave((t - v[i - 1][0]) / (v[i][0] - v[i - 1][0]))
  return v.at(-1)[1]
}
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
