// La capsula en vertical, como el video original: los mismos planos con la lente mas abierta, la luz mas baja y tres arreglos.
import { ESCENAS as E0 } from './capsula.js'
const LUZ = { maquina: .62, mesa: .6, crema: .5, final: .62, placa: 1.1, dibujo: .9, burbujas: .95 }, LENTE = { placa: .8, debajo: 1, celdas: 1, tueste: .8, cueva: .9, burbujas: 1, crema: .85, dibujo: .62, final: .62, mesa: .72, maquina: .86 }
/** Una pared de burbujas pegadas, de tres tamanos, que suben. */
const BURBUJAS = `
float cup(vec2 q, float e, float n, float se) { vec2 i = floor(q / e); float d = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 c = i + vec2(x, y); vec3 h = h33(vec3(c, se)); if (h.x > n) continue; float r = (.3 + .26 * h.y) * e; vec2 v = q - (c + .5 + (h.yz - .5) * .5) * e; float k = r * r - dot(v, v); if (k > 0.) d = max(d, sqrt(k)); } return d; }
float alto(vec2 q) { q.y -= T * .16; return max(max(cup(q, .3, .85, 1.), cup(q + vec2(3.1, T * -.1), .17, .8, 2.)), cup(q * mat2(.8, .6, -.6, .8), .085, .85, 3.)); }
float map(vec3 p) { gM = 1; if (p.z > .25) return p.z - .2; return (p.z - alto(p.xy)) * .45; }
void mat(int id, vec3 p, inout vec3 n, inout Mat m) { float f = 1. - clamp(n.z, 0., 1.); m.c = vec3(.15, .05, .006); m.ru = .07; m.em = vec3(1., .43, .05) * (.03 + 1.1 * pow(f, 1.9) + .3 * smoothstep(.2, .9, -n.y) + .12 * fbm2(p.xy * 4.)); }
`
export const ESCENAS = E0.map((e, i) => {
  const r = e.revela, c = e.camara, d = e.datos, desde = E0[i - 1]?.hasta ?? 0, n = { ...e }
  n.revela = t => { const v = r(t); return { ...v, exposicion: v.exposicion * (LUZ[e.id] ?? 1), vineta: .75 } }
  // la botella y la capsula usada van al centro: en vertical se salian
  const dx = e.id === 'mesa' && desde > 23.5 && desde < 25 ? t => .1 : () => 0
  n.camara = t => { const k = c(t); return { ...k, a: [k.a[0] + dx(t), k.a[1], k.a[2]], lente: (k.lente ?? 1.6) * (LENTE[e.id] ?? 1) } }
  if (e.id === 'mesa' && desde >= 25 && desde < 28) n.datos = t => { const v = d(t); v[9] = -v[9]; return v }
  if (e.id === 'burbujas') { n.id = 'burbujas-v'; n.camara = t => ({ de: [0, 0, 2.3 - .35 * (t - 21.85)], a: [0, .05, 0], lente: 1.6, abre: .01 }); n.glsl = e.glsl.slice(0, e.glsl.indexOf('float map(')) + BURBUJAS }
  if (e.id === 'dibujo') n.datos = t => d(t > 30.92 && t < 31.6 ? Math.min(31.6, t + .35) : t)
  if (e.id === 'crema') { n.id = 'crema-v'; n.glsl = e.glsl.replace('vec3(.83, .43, .13)', 'vec3(.74, .3, .06)') }
  return n
})
export const escena = t => ESCENAS.find(e => t < e.hasta) ?? ESCENAS.at(-1)
