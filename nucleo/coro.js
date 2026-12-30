// El ruido que se repite a compas ("¡Huss, huss, huss!"): se dice con la voz de quien lo hace, se corta en golpes y se coloca a tiempo con un bombo y una palmada. Es lo que la gente copia en los comentarios.
import fs from 'node:fs'
import { ff } from './medios.js'
const S = 44100
/** Segundos entre golpe y golpe, y cuantos caben en una escena. */
export const PASO = .34, MAXIMO = 8
/** Deja el coro listo, o null. Vale "huss" a secas o {"dice":"huss","veces":4,"quien":"Leo"}. */
export function coroDe(c) {
  if (!c) return null; const o = typeof c === 'string' ? { dice: c } : c, dice = String(o.dice ?? 'huss').replace(/[^\p{L}' ]+/gu, ' ').trim().split(/\s+/)[0]?.slice(0, 12) || 'huss'
  return { dice, veces: Math.min(MAXIMO, Math.max(2, Math.round(Number(o.veces) || 4))), ...(o.quien && { quien: String(o.quien) }) }
}
export const duraCoro = c => c.veces * PASO + .22
/** Lo que se le pide a la voz: la palabra cuatro veces, para quedarse con las tomas mejores. "huss" se escribe como suena en espanol. */
export const pideCoro = (c, es = true) => { const w = es && /^h+u+[sz]+h?$|^hush$/i.test(c.dice) ? 'jus' : c.dice, W = w[0].toUpperCase() + w.slice(1).toLowerCase(); return Array(4).fill(`¡${W}!`).join(' ').replace(/¡/g, es ? '¡' : '') }
export const letraCoro = c => Array(c.veces).fill(c.dice.toUpperCase()).join(' ')
/** Corta por los silencios. Devuelve [[de, a], ...] en muestras. */
export function golpes(x, sr = S) {
  const W = Math.round(sr * .01), E = []; for (let i = 0; i + W <= x.length; i += W) { let s = 0; for (let j = i; j < i + W; j++) s += x[j] * x[j]; E.push(Math.sqrt(s / W)) }
  const u = Math.max(...E, 1e-6) * .05, R = []; let a = -1, calla = 0; for (let i = 0; i <= E.length; i++) { if (i < E.length && E[i] > u) { if (a < 0) a = i; calla = 0 } else if (a >= 0 && (++calla > 5 || i === E.length)) { const b = i - calla + 1; if (b - a >= 12) R.push([a * W, b * W]); a = -1; calla = 0 } } return R
}
/** Mezcla: cada golpe a su tiempo, unos mas agudos que otros para que no suene a disco rayado. */
export function compas(x, veces, { sr = S, paso = PASO } = {}) {
  const G = golpes(x, sr), util = G.filter(([a, b]) => b - a < sr * .9), T = (util.length ? util : [[0, Math.min(x.length, Math.round(sr * .6))]]).sort((p, q) => Math.abs(p[1] - p[0] - sr * .42) - Math.abs(q[1] - q[0] - sr * .42)).slice(0, 3), N = Math.round((veces * paso + .22) * sr), y = new Float32Array(N), P = sr * paso; let z = 7; const azar = () => (z = z * 16807 % 2147483647) / 1073741823.5 - 1
  for (let n = 0; n < veces; n++) {
    const [a, b] = T[n % T.length], v = 2 ** ([0, 0, -1.5, 2.5][n % 4] / 12), largo = Math.min((b - a) / v, P * (n === veces - 1 ? 1.6 : 1.12)), i0 = Math.round(n * P); let m = 1e-6; for (let i = a; i < b; i++) m = Math.max(m, Math.abs(x[i])); const g = (n % 4 === 3 ? .82 : .7) / m
    for (let i = 0; i < largo && i0 + i < N; i++) { const q = a + i * v, k = Math.floor(q), f = q - k, e = Math.min(1, i / (sr * .004), (largo - i) / (sr * .05)); y[i0 + i] += ((x[k] ?? 0) * (1 - f) + (x[k + 1] ?? 0) * f) * g * e }
    let fa = 0; for (let i = 0; i < sr * .2 && i0 + i < N; i++) { const s = i / sr; fa += 2 * Math.PI * (48 + 100 * Math.exp(-s * 40)) / sr; y[i0 + i] += Math.sin(fa) * Math.exp(-s * 17) * .5 }
    if (n % 2) { let u = 0; for (let i = 0; i < sr * .09 && i0 + i < N; i++) { const r = azar(), d = r - u; u = r; y[i0 + i] += d * Math.exp(-i / sr * 48) * .16 } }
  }
  let m = 1e-6; for (const s of y) m = Math.max(m, Math.abs(s)); const g = .86 / Math.max(m, .86); for (let i = 0; i < N; i++) y[i] *= g; return y
}
/** De la voz grabada al archivo del coro. */
export async function hazCoro(voz, archivo, veces) {
  const { out } = await ff(['-i', voz, '-vn', '-ac', '1', '-ar', String(S), '-f', 'f32le', '-']), x = new Float32Array(out.buffer.slice(out.byteOffset, out.byteOffset + (out.length & ~3))), y = compas(x, veces), b = Buffer.alloc(44 + y.length * 2)
  b.write('RIFF', 0); b.writeUInt32LE(36 + y.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(S, 24); b.writeUInt32LE(S * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(y.length * 2, 40); y.forEach((v, i) => b.writeInt16LE(Math.round(v * 32767), 44 + i * 2)); fs.writeFileSync(archivo, b); return archivo
}
