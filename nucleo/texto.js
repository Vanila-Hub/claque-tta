// Editar desde el texto: que se dice en cada momento del montaje y que trozos hay que cortar para quitar unas palabras.
import { avance, cola, correr, fin } from './tiempo.js'
const PAUSA = .6, JUNTO = .13, ANTES = .07, RESTO = .35
/** Clips cuya voz se lee: los marcados como voz y los videos con sonido. Si no hay ninguno, el audio que no sea musica de fondo. */
export function hablan(p) {
  const pista = c => p.pistas.find(k => k.id === c.pista), S = p.clips.filter(c => { const k = pista(c); return p.medios[c.medio]?.audio && k && !k.silenciada && !k.oculta && !Array.isArray(c.velocidad) && !(c.volumen <= -60) })
  const V = S.filter(c => c.voz || pista(c).tipo === 'video'); return (V.length ? V : S.filter(c => !c.bajar && !/^efecto_/.test(c.medio) && p.medios[c.medio].dur >= 2.5)).sort((a, b) => a.inicio - b.inicio)
}
/** Que parte de cada archivo hace falta escuchar: { medio: [desde, hasta] }. */
export function usado(p) { const r = {}; for (const c of hablan(p)) { const a = c.desde ?? 0, b = Math.min(p.medios[c.medio].dur, a + c.dur * (c.velocidad ?? 1)), x = r[c.medio]; r[c.medio] = x ? [Math.min(x[0], a), Math.max(x[1], b)] : [a, b] } return r }
/** Palabras del montaje en orden: { w, a, b, clip }, en segundos del montaje. "voz": { medio: [[palabra, inicio, fin], ...] } */
export function palabras(p, voz) {
  const L = []; for (const c of hablan(p)) { const v = c.velocidad ?? 1, d = c.desde ?? 0, h = d + c.dur * v; for (const [w, a, b] of voz[c.medio] ?? []) { const m = (a + b) / 2; if (m >= d && m < h) L.push({ w, a: Math.max(c.inicio, c.inicio + (a - d) / v), b: Math.min(fin(c), c.inicio + (b - d) / v), clip: c.id, medio: c.medio }) } }
  L.sort((x, y) => x.a - y.a); return L.filter((x, i) => !L.slice(Math.max(0, i - 6), i).some(y => y.clip !== x.clip && y.medio === x.medio && y.w === x.w && Math.abs(y.a - x.a) < .15)) // el mismo archivo en dos pistas
}
/** Agrupa en frases: [primera, ultima]. */
export function frases(P) { const r = []; let i = 0; P.forEach((x, j) => { const s = P[j + 1]; if (!s || /[.?!…]["»”]?$/.test(x.w) || s.a - x.b > 1 || (j - i >= 24 && /[,;:]$/.test(x.w)) || j - i >= 45) { r.push([i, j]); i = j + 1 } }); return r }
/** Silencios entre palabras que se pueden acortar: [palabra anterior, segundos]. */
export const pausas = P => P.flatMap((x, i) => P[i + 1] && P[i + 1].a - x.b > PAUSA ? [[i, +(P[i + 1].a - x.b).toFixed(2)]] : [])
/** Trozos del montaje que hay que cortar para quitar unas palabras y unas pausas, sin comerse las vecinas ni dejar huecos raros. */
export function cortes(p, P, quitar = [], calla = []) {
  const no = new Set(); for (const [i, j] of quitar) for (let k = i; k <= j; k++) no.add(k); const R = [], de = id => p.clips.find(c => c.id === id)
  for (let i = 0; i < P.length; i++) {
    if (!no.has(i)) continue; let j = i; while (no.has(j + 1)) j++; const A = P[i - 1], B = P[j + 1], x = P[i], y = P[j], cx = de(x.clip), cy = de(y.clip)
    let a = A && x.a - A.b <= 1 ? Math.max(A.b, Math.min(A.b + JUNTO, x.a - .02)) : x.a - ANTES, b = B && B.a - y.b <= 1 ? Math.max(y.b, B.a - ANTES) : y.b + JUNTO
    if (A?.clip !== x.clip && a - cx.inicio < RESTO) a = cx.inicio; if (B?.clip !== y.clip && fin(cy) - b < RESTO) b = fin(cy); if (A) a = Math.max(a, A.b); if (B) b = Math.min(b, B.a); R.push([a, b]); i = j
  }
  for (const i of calla) { const A = P[i], B = P[i + 1]; if (A && B && B.a - A.b > JUNTO + ANTES) R.push([A.b + JUNTO, B.a - ANTES]) }
  return R.map(([a, b]) => [+a.toFixed(3), +b.toFixed(3)])
}
/** Quita unos trozos de todo el montaje y junta lo que queda. Video y voz se cortan; musica, fotos y textos siguen de largo y solo se acortan. */
export function recortar(p, tramos, idNuevo) {
  const f = x => Math.round(x * p.fps) / p.fps, m1 = 1 / p.fps, R = []
  for (const [a, b] of tramos.map(([a, b]) => [Math.max(0, f(a)), f(b)]).filter(([a, b]) => b > a + 1e-6).sort((x, y) => x[0] - y[0])) { const u = R.at(-1); if (u && a - u[1] < .1) u[1] = Math.max(u[1], b); else R.push([a, b]) }
  const mapa = t => f(R.reduce((s, [a, b]) => s - Math.max(0, Math.min(t, b) - a), t)), fuera = t => R.some(([a, b]) => t >= a && t < b), voces = new Set(hablan(p).map(c => c.id)), todos = p.clips; p.clips = []
  for (const c of todos) {
    const i = c.inicio, e = fin(c), k = p.pistas.find(k => k.id === c.pista).tipo; if (!R.some(([a, b]) => a < e - 1e-6 && b > i + 1e-6)) { c.inicio = mapa(i); p.clips.push(c); continue }
    if (k === 'grafico' || c.ajuste || p.medios[c.medio]?.tipo === 'imagen' || (k === 'audio' && !voces.has(c.id))) {
      c.inicio = mapa(i); c.dur = f(mapa(e) - c.inicio); if (c.dur < m1 - 1e-6) continue
      if (c.tipo === 'subtitulos') { const q = t => +Math.max(0, mapa(i + t) - c.inicio).toFixed(3); c.lineas = c.lineas.flatMap(([a, b, w, s]) => {
        const W = w.split(/\s+/); if (s?.length === W.length) { const L = W.map((x, n) => [x, s[n]]).filter(([, t]) => !fuera(i + t + .03)); if (!L.length) return []; return [[q(L[0][1]), q(b), L.map(x => x[0]).join(' '), L.map(x => q(x[1]))]] }
        return [[q(a), q(b), w, ...(s ? [s.map(q)] : [])]] }).filter(l => l[1] - l[0] > .05); if (!c.lineas.length) continue }
      p.clips.push(c); continue
    }
    const T = []; let x = i; for (const [a, b] of R) if (b > i && a < e) { if (a > x) T.push([x, a]); x = Math.max(x, b) } if (x < e) T.push([x, e])
    T.filter(([a, b]) => b - a > m1 - 1e-6).forEach(([a, b], n) => {
      const d = a - i, y = structuredClone(c); if (n) y.id = idNuevo(p, todos, k); if (d > 1e-6) { delete y.entra; if (y.encaje) for (const q of ['x', 'y', 'escala', 'acercar']) if (Array.isArray(y.encaje[q])) y.encaje[q] = correr(y.encaje[q], -d); if (Array.isArray(y.velocidad)) y.velocidad = correr(y.velocidad, -d); y.desde = +((c.desde ?? 0) + avance(c.velocidad, d)).toFixed(4) }
      if (b < e - 1e-6) delete y.sale; y.inicio = mapa(a); y.dur = f(b - a); p.clips.push(y)
    })
  }
  for (const c of p.clips) for (const z of ['entra', 'sale']) if (c[z]?.dur > c.dur) delete c[z]
  for (const c of p.clips) { const m = p.medios[c.medio]; if (!m || m.tipo === 'imagen') continue; const l = cola(p, c); if (l && (c.desde ?? 0) + avance(c.velocidad, c.dur + l) > m.dur + 1.5 / p.fps) delete p.clips.find(x => x.pista === c.pista && x.id !== c.id && Math.abs(x.inicio - fin(c)) < 1e-3).entra } // ya no queda material para esa transicion
  return R.reduce((s, [a, b]) => s + b - a, 0)
}
