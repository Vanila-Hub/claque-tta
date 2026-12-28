// La piel por dentro, pixel a pixel: capas, sangre bola a bola, herida que se abre y se cierra. "d" es la profundidad desde la superficie.
import { azar, celdas, h2, Lienzo, mez, mix, paso, ruido, sat, suave, trama } from './base.mjs'
import { celulas, chorros, pintaCarne, pintaHilos, sube as alza } from './hebras.mjs'
export const W = 440, CIELO = 270, FONDO = 520, H = CIELO + FONDO, CX = 220, R = 3.3
export const onda = x => 72 + Math.sin(x * .19) * 6 + Math.sin(x * .19 * 2 + .6) * 1.5
const ROSA = [0x8d3560, 0xc25f86, 0xe48fae, 0xf6b9cb, 0xffdfe4], MUS = [0x541018, 0x7a1c22, 0x982a2c, 0xb03a38, 0xc24a44, 0xd4635a], GRASA = [0xc98a3a, 0xe6b04c, 0xf4cb69, 0xfde08e, 0xfff0b8]
/** Color de cada capa sin herida. */
export function capa(x, d) {
  const o = onda(x), y = d + (ruido(x * .03, 3) - .5) * 3
  if (d < 9 + ruido(x * .08, 1) * 2) { const f = Math.floor(d / 3), k = (x + f * 7) % 15; return d < 1 ? 0x6e4a22 : k < 1 || d % 3 < 1 ? 0xb98a45 : h2(Math.floor((x + f * 7) / 15), f) > .5 ? 0xe9c67e : 0xf6dc9b }
  if (d < o - 2) { const k = o - d; if (k < 15) { const a = (x / 6.5 + .5) % 1 - .5, q = Math.hypot(a * 1.5, (k - 8) / 9); return q > .72 ? 0x7c2c58 : q < .22 ? 0x6b2350 : q < .5 ? 0xc0507e : 0xa23f6c }
    const f = Math.floor((d + 1) / 10.5), X = x / 12.5 + (f % 2) * .5 + h2(f, 3) * .3, g = Math.floor(X), px = (X - g - .5 + (h2(g, f, 41) - .5) * .16) * 12.5, py = (d + 1) - f * 10.5 - 5.2 + (h2(g, f, 42) - .5) * 2, q = Math.hypot(px / (5.5 + h2(g, f, 43) * .9), py / (4.5 + h2(g, f, 44) * .7)); const hondo = d / o; if (q > 1) return mez(0xc2688c, 0x8d3560, hondo); if (q > .84) return mez(0xd98aa8, 0xb35580, hondo); if (q < .28) return mez(0xb85c80, 0x8a3560, hondo); if (q < .42) return 0xe39ab2; return mez(px + py * 1.4 < -2 ? 0xffeef0 : px + py < 3 ? 0xfccdd8 : 0xf0a9bf, 0xd87ba0, hondo * .45) }
  if (d < o + 2.2) return d < o - .9 ? 0xd9b9c6 : d < o + 1 ? 0xffffff : 0xe6cfd8
  if (d < 128) { const m = 34, a = ((x + 8) % m + m) % m - m / 2, top = onda(x - a) + 13, w = Math.abs(a); if (d > top - 5 && w < 9) { const arc = d < top + 3 ? Math.hypot(a, d - top - 3) : w; if (arc > 3.2 && arc < 8.6) return arc < 4.2 || arc > 7.6 ? 0x5e1018 : (Math.floor(d / 5) + (a > 0 ? 1 : 0)) % 3 ? 0xa3242c : 0xe0605c } if (d > 122) return d < 124 ? 0x5e1018 : 0xa3242c; const n = ruido(x * .06, y * .05, 5) + ruido(x * .2, y * .03, 6) * .3; const v = Math.abs(n % .22 - .11) < .008; return v ? 0xd799b4 : paso([0xa85a80, 0xb7678c, 0xc37798, 0xcd87a4], sat(n / 1.3)) }
  if (d < 146) { const n = ruido(x * .05, y * .12, 8); return Math.abs(n - .5) < .022 ? 0xcf93b6 : paso([0x8d4a78, 0x9d5886, 0xab6692], n) }
  if (d < 152 || d > 172 && d < 178) { const k = d < 152 ? d - 146 : 178 - d, u = (x + (d < 152 ? 4 : 0)) % 17; return k < 1 ? 0x5a1524 : k > 4.5 ? 0x4a0a10 : u < 1.5 ? 0x8a2f42 : k > 2.6 ? 0xc65a68 : 0xeda3a0 }
  if (d < 178) return 0x4a0a10
  if (d < 199) { const n = ruido(x * .045, y * .16, 9) + ruido(x * .2, y * .5, 10) * .15; return Math.abs(n - .55) < .015 ? 0xc286b4 : paso([0x7d4473, 0x8d5282, 0x9d6190, 0xa96d99], sat(n / 1.15)) }
  if (d < 236) { const c = celdas(x / 17 + ruido(x * .1, d * .1, 2) * .25, d / 13, 12, .85), e = c[1] - c[0]; if (e < .1) return c[2] > .5 ? 0xd98a7c : 0xe2a08d; if (e < .17) return 0xb8742e; return paso(GRASA, sat(.55 - c[4] * -.8 - c[3] * -.5 + (h2(x, d) - .5) * .12)) }
  if (d < 239) return d < 238 ? 0xdfe6e4 : 0x7f8d92
  return musculo(x, d)
}
export function musculo(x, d) { const w = Math.sin(x * .035 + 1) * 3 + Math.sin(x * .09) * 1.4 + ruido(x * .05, d * .02, 3) * 5, y = d + w, f = Math.floor(y / 13), v = y - f * 13, corr = h2(f, 1, 5) * 60, m = 44 + h2(f, 2, 5) * 22, u = ((x + corr) % m + m) % m, nuevo = d > 372; if (v < 1.2) return MUS[0]; if (u < 1.1) return MUS[1]
  if (!nuevo) { const g = Math.floor((x + corr) / m), nx = m * (.25 + h2(f, g, 21) * .5), q = Math.hypot((u - nx) / 5.5, (v - 6) / 2.6); if (h2(f, g, 22) > .35) { if (q < .45 && u < nx) return 0x9fd0b8; if (q < 1) return q < .7 ? 0x1d3b33 : 0x0e1d1b } }
  let l = .72 - Math.abs(v - 4.5) / 13 + (ruido(x * .5, f * 9 + v * .25, 14) - .5) * (nuevo ? .16 : .42); if (v < 3) l += .12; if (v > 10.5) l -= .2; return paso(MUS.slice(1), sat(l)) }
/** Lo que se ve de fondo, ya dibujado una vez. */
const TEX = new Lienzo(W, FONDO); for (let d = 0; d < FONDO; d++) for (let x = 0; x < W; x++) TEX.d[d * W + x] = capa(x, d)
const nervio = x => 117 + Math.sin(x * .036 + 2.2) * 9; for (let x = 0; x < W; x++) for (let k = -2; k < 3; k++) TEX.p(x, nervio(x) + k, Math.abs(k) === 2 ? 0x7a5410 : k < 0 ? 0xffe27a : 0xd9a52c)
for (let i = 0; i < 6; i++) { const x = 32 + i * 74; TEX.bola(x, nervio(x), 5.5, (u, v, d) => d > .8 ? 0x7a5410 : d < .4 ? 0xfff6c8 : 0xf2c445) }
for (const [x, d] of [[42, 97], [322, 100], [404, 95]]) TEX.bola(x, d, 8, (u, v, q) => q > .86 ? 0xa06a52 : q < .3 ? 0xe9b98a : v < 0 ? 0xfff4dc : 0xf3d9b4)
/** Las bolas que corren por la arteria (se repite cada W). */
const RIO = new Int32Array(20 * W).fill(-1); { const r = azar(9), c = new Lienzo(W, 20); c.d.fill(-1); for (let i = 0; i < 90; i++) { const x = r() * W, y = 3 + r() * 14, g = 2.4 + r() * 1.2; for (const k of [-W, 0, W]) c.bola(x + k, y, g, (u, v, d) => d > .8 ? 0x6b1016 : u + v < -.55 ? 0xf48a80 : 0xc3343a) } RIO.set(c.d) }

// ---- la herida en el tiempo (segundos del corte) ----
export const TIRO = 3.5
/** Hasta donde ha llegado la punta. */
export const punta = t => t < TIRO ? -260 * (TIRO - t) / .62 : t < 9.02 ? 364 * (1 - Math.exp(-(t - TIRO) * 2.35)) * 1.012 : mix(368, -260, suave(9.02, 9.75, t) ** 1.25)
const llega = d => TIRO + -Math.log(1 - sat(d / 368.5, 0, .999)) / 2.35, pulso = u => u <= 0 ? 0 : u < .2 ? suave(0, .2, u) : Math.exp(-(u - .2) * 3.1) * Math.cos(Math.min(1.2, (u - .2) * 1.5))
const TOPE = 388
export function ancho(d, t) { if (d > TOPE) return 0; d = Math.max(0, d); const u = t - llega(Math.min(d, 362)); if (u <= 0) return 0; const gel = u > .25 ? 6 * Math.exp(-(u - .25) * 2.1) * Math.sin((u - .25) * 15) : 0, f = d > 330 ? Math.sqrt(sat((TOPE - d) / 58)) : 1, tubo = Math.min(1, u / .12) * mix(33, 27, d / 380), mov = 78 * pulso(u) * (1 - .35 * suave(300, 368, d)), ab = suave(6.6, 8.1, t), an = mix(96, 50, sat(d / 370) ** .85), fin = mix(1, .9, suave(13, 16, t)); const cono = t < 6.5 ? Math.max(4, (punta(t) - d) * mix(1.05, 2.4, suave(4.3, 6, t)) + 6) : 999; return (Math.min(cono, Math.max(tubo + mov + gel, mix(tubo, an * fin, ab))) + 3 * ab * Math.sin(t * 3 + d * .04) * (1 - suave(11, 13, t))) * f }
/** Cicatrizado: musculo, relleno rosa y piel. */
export const CURA = { mus: t => suave(18.4, 20.4, t), sube: t => mix(mix(240, 66, suave(21.1, 23.2, t)), -10, suave(23.1, 24.7, t)), piel: t => suave(23.1, 24.7, t) }
const irreg = (d, l) => (ruido(d * .16, l * 9, 31) - .5) * 7 + (h2(d >> 1, l, 32) - .5) * 2.4
export function borde(d, t, l) { let w = ancho(d, t); if (w <= 0) return 0; w += irreg(d, l) * Math.min(1, w / 20); if (t > 18 && d > 236) w *= 1 - CURA.mus(t) * 1.02; else if (t > 21 && d >= 72) w = mix(w, 9 + irreg(d, l) * .4, suave(0, 55, d - CURA.sube(t))); else if (t > 23) { const p = CURA.piel(t); w = Math.max(p >= 1 ? 1.6 : 0, w * (1 - p) * mix(1, 1 - d / 80, Math.min(1, p * 4)) + 1.6) } return Math.max(0, w) }

// ---- la sangre: se empujan unas a otras y contra las paredes ----
export function sangre(fps, hasta) { const r = azar(77), X = [], Y = [], VX = [], VY = [], G = [], PASOS = Math.max(1, Math.round(120 / fps)), E = 30 / fps, dt = 1 / fps / PASOS, FOTOS = [], CE = 7.4; const nace = (x, y, vx, vy) => { X.push(x); Y.push(y); VX.push(vx); VY.push(vy); G.push(r()) }
  for (let f = 0; f < Math.ceil((hasta - TIRO) * fps); f++) { const t = TIRO + f / fps
    // cuantas tiene que haber
    const meta = t < 4 ? 26 * (t - TIRO) * 2 : t < 5.2 ? 30 + (t - 4) * 330 : t < 7 ? 430 + (t - 5.2) * 620 : t < 9 ? 1560 + (t - 7) * 230 : t < 9.35 ? 0 : 2150, tapa = t > 10.25
    let falta = Math.min(meta - X.length, (t > 9.35 ? 30 : 26) * E); while (falta-- > 0) { const l = r() < .5 ? -1 : 1, p = punta(t), d = t < 4.1 ? r() * 60 : t < 5 ? r() * Math.min(p, 230) : r() < .55 ? 140 + r() * 45 : r() * 350; if (d > p && t < 9) continue; const w = ancho(d, t); if (w < 6) continue; const fu = t < 4.6; nace(CX + l * (w - 4), d, -l * (20 + r() * 70), fu ? -260 - r() * 330 : t < 7.2 ? -120 - r() * 420 : -20 - r() * 50) }
    for (let s = 0; s < PASOS; s++) { const T = t + s * dt, n = X.length, P = punta(T), base = P - 117, PX = X.slice(), PY = Y.slice(), quieto = suave(11.5, 13, T)
      const borbo = T > 5 && T < 7.3 ? 1 : 0; for (let i = 0; i < n; i++) { VY[i] += 420 * dt; if (borbo && Y[i] < 200 && Y[i] > -8 && Math.abs(X[i] - CX) < 26) { const c = 900 * dt * (1 - suave(6.6, 7.3, T)) * (.4 + 1.2 * ruido(X[i] * .09, T * 4, 3)); VY[i] -= c; VX[i] += (ruido(X[i] * .1, T * 5 + Y[i] * .03, 4) - .5) * c * 1.6 }; VX[i] *= 1 - 1.1 * dt; VY[i] *= 1 - .6 * dt; X[i] += VX[i] * dt; Y[i] += VY[i] * dt }
      const M = new Map(), k = (a, b) => a * 4096 + b; for (let i = 0; i < n; i++) { const q = k(Math.floor(X[i] / CE) + 50, Math.floor(Y[i] / CE) + 200); let L = M.get(q); if (!L) M.set(q, L = []); L.push(i) }
      for (let v = 0; v < 2; v++) { for (let i = 0; i < n; i++) { const a = Math.floor(X[i] / CE) + 50, b = Math.floor(Y[i] / CE) + 200; for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) { const L = M.get(k(a + p, b + q)); if (L) for (const j of L) if (j > i) { const dx = X[j] - X[i], dy = Y[j] - Y[i], D = dx * dx + dy * dy, m = (G[i] > .93 ? 4.4 : R - .1) + (G[j] > .93 ? 4.4 : R - .1); if (D < m * m && D > 1e-6) { const e = Math.sqrt(D), z = (m - e) / e * .42; X[i] -= dx * z; Y[i] -= dy * z; X[j] += dx * z; Y[j] += dy * z } } } }
        for (let i = 0; i < n; i++) { const d = Y[i]; if (d > -1) { const w = Math.max(3, ancho(d + 2, T) - 3), x = X[i] - CX; if (Math.abs(x) > w) { if (d < 7 && Math.abs(x) > w + 6) Y[i] = -1.5; else X[i] = CX + Math.sign(x) * w } const lim = Math.min(TOPE - 5, T < 9 ? P + 14 : 999); if (Y[i] > lim) Y[i] = lim } if (tapa && Y[i] < 5) Y[i] = 5; const x = X[i] - CX, y = Y[i]; if (y > base - 3 && y < P + 2) { const q = (y - base) / 117, g = 28 * (q < .5 ? 1 : Math.pow(Math.max(0, 1 - Math.pow((q - .5) / .5, 2.1)), .62)); if (Math.abs(x) < g) { if (T > 9.02) { Y[i] = Math.min(Y[i], base - 3) } else X[i] = CX + (x < 0 ? -g : g) } } } }
      for (let i = 0; i < n; i++) { const tope = 420; VX[i] = sat((X[i] - PX[i]) / dt, -tope, tope) * (1 - .5 * quieto) * .985; VY[i] = sat((Y[i] - PY[i]) / dt, -700, tope) * (1 - .5 * quieto) * .985 }
    }
    for (let i = X.length - 1; i >= 0; i--) if (X[i] < -10 || X[i] > W + 10 || Y[i] < -CIELO - 60 || Y[i] < 0 && Math.abs(X[i] - CX) > 150 && r() < .3 * E || Y[i] < -34 && r() < (t > 9.3 ? .3 : .035) * E) for (const A of [X, Y, VX, VY, G]) A.splice(i, 1)
    FOTOS.push({ x: Float32Array.from(X), y: Float32Array.from(Y), g: Float32Array.from(G) }) }
  return t => FOTOS[Math.max(0, Math.min(FOTOS.length - 1, Math.round((t - TIRO) * fps)))] }

// ---- hilos, plaquetas y defensas: sitios fijos ----
const rr = azar(5)
const ESTRE = Array.from({ length: 74 }, (_, i) => { const l = i % 2 ? 1 : -1, d = i < 46 ? 14 + rr() * 330 : 352 + rr() * 26; return { d, x: i < 46 ? l * (i % 3 ? 1 - rr() * .16 : rr() * .9) : rr() * 1.7 - .85, t: 11.6 + rr() * 1.6, f: rr(), g: 4.5 + rr() * 3.2, sx: rr() - .5, sy: rr() * 70 } })
export const MACRO = Array.from({ length: 13 }, (_, i) => ({ x: ((i * .618) % 1) * 1.5 - .75, d: 32 + i * 26.5, f: rr() * 9, g: 11 + rr() * 3.5, t: 15 + rr() * .8, l: i % 2 ? 1 : -1 }))
const BLANCAS = Array.from({ length: 34 }, () => ({ x: rr() * 1.8 - .9, d: 12 + rr() * 350, f: rr() * 9 }))
export const macroEn = (m, t) => { const w = ancho(m.d, t) - 12, e = suave(m.t, m.t + 1, t), q = m.x * w + Math.sin(t * 1.1 + m.f) * 7; let x = CX + mix(m.l * (w + 60), q, e), d = m.d + Math.cos(t * .9 + m.f) * 6; const c = Math.max(0, t - 18.6); if (m.d > 210) d = mix(d, 36 + (m.f * 61) % 180, suave(18.2, 19.6, t)); if (t > 21.3) x = CX + (x < CX ? -1 : 1) * mix(Math.abs(x - CX), 34 + (m.f * 37 % 120), suave(21.3, 23.4, t)); if (t > 22.4 && d < 84) d = mix(d, 100 + m.f * 3, suave(22.4, 23.6, t)); return [x, d, c] }
export function defensa(o, x, y, g, f, t, come) { const br = a => 1.02 + .2 * Math.sin(a * 2 + f + t * 1.6) + .13 * Math.sin(a * 5 - t * 2.1 + f * 2) + .1 * Math.sin(a * 9 + f) + .07 * Math.sin(a * 14 - f * 3), n = Math.ceil(g * 1.8); for (let b = -n; b <= n; b++) for (let a = -n; a <= n; a++) { const q = Math.hypot(a, b) / (g * br(Math.atan2(b, a))); if (q < 1) o.p(x + a, y + b, q > .84 ? 0x8a5414 : q > .68 ? 0xf0b13a : a + b < -g * .4 ? 0xfff0a8 : (a * 3 + b * 5 & 15) === 0 ? 0xe0a030 : 0xf8d066) } o.bola(x + Math.sin(f) * 2, y + Math.cos(f) * 2, g * .4, (u, v, d) => d > .75 ? 0x5a300c : 0x8d5216); if (come) o.bola(x + Math.cos(t + f) * g * .62, y + Math.sin(t + f) * g * .62, 3.4, (u, v, d) => d > .78 ? 0x6b1016 : u + v < -.5 ? 0xf48a80 : 0xd0453f) }
export function brillo(o, x, y, g, c = 0xfff6cf) { g = Math.round(g); if (g < 1) return; for (let k = -g; k <= g; k++) { o.p(x + k, y, Math.abs(k) > g * .6 ? 0xf0cf7c : c); o.p(x, y + k, Math.abs(k) > g * .6 ? 0xf0cf7c : c) } if (g > 3) for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) o.p(x + a, y + b, c) }
const GLOBO = (u, v, d) => d > .82 ? 0x9a5f14 : u + v < -.5 ? 0xfff6c0 : d < .6 ? 0xf8cf62 : 0xe0a336
const BOL = [[0x4d0a0f, 0x961c23, 0xbb3338, 0xee8a82], [0x330609, 0x6b1219, 0x8c232a, 0xb9524f]]

/** Dibuja el corte entero en el segundo t. */
export function corte(o, t, SAN, bala, HEB) { const D = o.d, viva = t >= TIRO, S = viva && t < 21 ? SAN(t) : null
  for (let y = 0; y < CIELO; y++) { const k = y / CIELO; for (let x = 0; x < W; x++) D[y * W + x] = trama(x, y, k) ? 0x0c1a1f : 0x070e12 }
  // que tapa la sangre: bolas mas gordas y oscuras por detras
  const cub = new Uint8Array(W * H); if (S) for (let i = 0; i < S.x.length; i++) { const g = t < 5 ? 4.4 : S.y[i] < -4 ? 6.5 : 8.5, cx = S.x[i], cy = S.y[i] + CIELO; if (S.y[i] < -3 && t < 5.1) continue; for (let b = -g; b <= g; b++) { const w = Math.sqrt(g * g - b * b) | 0, yy = Math.round(cy + b); if (yy < 0 || yy >= H) continue; const a = Math.max(0, Math.round(cx - w)), z = Math.min(W - 1, Math.round(cx + w)); cub.fill(1, yy * W + a, yy * W + z + 1) } }
  if (cub) for (let y = 0; y < CIELO; y++) for (let x = 0; x < W; x++) if (cub[y * W + x]) D[y * W + x] = 0x611014
  const rem = pulso(t - TIRO), lev = alza(t, 0), tem = t > TIRO && t < 7 ? 1 : t > 9.05 && t < 10.6 ? 2 : 0, cua = suave(13.6, 16.4, t), seca = suave(15.4, 18.6, t), sube = CURA.sube(t), frente = x => sube + Math.sin(x * .35) * 2
  for (let d = -34; d < FONDO; d++) { const L = borde(d, t, 0), Q = borde(d, t, 1), y = d + CIELO; for (let x = 0; x < W; x++) { const dx = x - CX, w = dx < 0 ? L : Q, a = Math.abs(dx), i = y * W + x; const arr = lev ? lev * Math.exp(-Math.max(0, a - w) / 34) * Math.exp(-Math.max(0, d) / 150) : 0, ge = tem === 1 ? 6.5 * Math.exp(-(t - TIRO) * 1.7) * Math.sin(Math.max(0, a - w) * .07 - (t - TIRO) * 17 + d * .02) * Math.exp(-Math.max(0, a - w) / 95) * Math.min(1, (t - TIRO) * 9) : tem === 2 ? 3 * Math.exp(-(t - 9.05) * 2.6) * Math.sin(Math.max(0, a - w) * .08 - (t - 9.05) * 19) * Math.exp(-Math.max(0, a - w) / 80) : 0, sup = ancho(0, t) * (t > 18 ? 0 : .055) * Math.exp(-Math.max(0, a - w) / 26), de = d + arr + ge + (d < 60 ? sup : 0)
      if (de < 0) continue
      if (a >= w || w <= .5) { const e = a - w, sx = dx < 0 ? CX - a + w * Math.exp(-e / 72) : CX + a - w * Math.exp(-e / 72), sd = Math.min(FONDO - 1, de | 0), rx = Math.max(0, Math.min(W - 1, Math.round(sx))); let c = TEX.d[sd * W + rx]; if (sd >= 152 && sd < 172) { const q = RIO[(sd - 152) * W + (((rx + Math.round(t * 34 * (dx < 0 ? 1 : 1))) % W) + W) % W]; c = q >= 0 ? q : c } if (w > 3) { if (e < 1.3) c = 0x4a0a12; else if (e < 5 + ruido(d * .3, 7) * 5 && t < 24) c = mez(c, 0xa02a34, .5 * (1 - e / 10)) } if (t > 18 && d > 238 && d < 390) { const q = ancho(d, 18) + irreg(d, dx < 0 ? 0 : 1), n = 1 - suave(20.3, 21.6, t); if (a < q) c = mez(c, 0xf2857c, .42 * n) } if (t > 21 && d >= 72 && d < 238) { const q = ancho(d, 18); if (a < q) c = mez(c, 0xf0a0a8, .22 * (1 - suave(23.5, 25.5, t))) } D[i] = c; continue }
      // dentro de la herida
      if (t > 23 && d < 74 && CURA.piel(t) > .9) { D[i] = Math.floor((d + dx) / 3) % 2 ? 0xe7a0aa : 0xd98a98; continue }
      let c = 0x23060a; if (cub[i]) c = 0x611014; if (t > 8 && t < 9.9 && !cub[i]) c = 0x1c0508
      if (cua > 0 && trama(x, y, cua)) { const n = ruido(x * .05, d * .07, 41); c = paso([0x5b1c2a, 0x6b2432, 0x78303c, 0x863a46], n); if ((x * 3 + d * 7) % 23 === 0) c = 0x521724 }
      if (t > 13.4 && d < 14) { const p = suave(13.4, 14.4, t), k = d - 4 - Math.sin(x * .13) * 2.2 - ruido(x * .2, 4) * 2; if (k < 0) { D[i] = cielo(x, y); continue } if (k < 5 * p) c = k < 1.2 ? 0x5e2a0e : k < 3 ? 0xc9742c : 0x8f4418 } else if (t > 10.2 && d < 3) { D[i] = cielo(x, y); continue }
      if (t > 21 && d > frente(x) && d >= 60 && d < 240) { const s = Math.floor((d + Math.abs(dx) * .35 + Math.sin(x * .4) * 1.5) / 4) % 2; c = d < frente(x) + 2 ? 0xffd9d4 : s ? 0xf2a7ae : 0xd97f8e } D[i] = c } }
  function cielo(x, y) { return trama(x, y, .4) ? 0x0c1a1f : 0x0a171b }
  if (!viva) { bala(o, CX, punta(t) - 117 + CIELO, t); return }
  const dentro = (x, d) => Math.abs(x - CX) < borde(Math.round(d), t, x < CX ? 0 : 1) - 1
  // detras de las pinzas y la bala: la sangre
  if (S) { const P = BOL[t > 14 ? 1 : 0], vis = 1 - seca; for (let i = 0; i < S.x.length; i++) { if (h2(i, 9) > vis) continue; const g = S.g[i], x = S.x[i], y = S.y[i] + CIELO, gr = g > (t > 7.6 ? .985 : .9), q = P; if (t > 13.4 && S.y[i] < 14) continue; if (gr) o.bola(x, y, 4.9, (u, v, d) => d > .84 ? 0x5c0c12 : d < .34 ? 0x8f1c24 : u + v < -.6 ? 0xffb0a6 : d < .5 ? 0xb52f35 : 0xe05a58); else o.bola(x, y, 2.9, (u, v, d) => d > .86 ? q[0] : u + v < -.75 ? q[3] : u + v < .1 ? q[2] : q[1]) } }
  // trozos de arteria hinchados
  if (t > 5 && t < 14) for (const l of [-1, 1]) for (let k = 0; k < 7; k++) { const d = 146 + k * 5, w = borde(d, t, l < 0 ? 0 : 1); o.bola(CX + l * (w + 2 - (k % 3) * 3), d + CIELO + Math.sin(t * 4 + k), 5, (u, v, q) => q > .84 ? 0x6b1016 : u + v < -.5 ? 0xff9a8e : 0xd5413f) }
  celulas(o, t); pintaCarne(o, HEB, t); if (t < 7.6) chorros(o, t)
  if (t < 9.8) bala(o, CX, punta(t) - 117 + CIELO, t)
  if (t > 7.45 && t < 9.9) { const e = t < 9.02 ? mix(-300, punta(9) - 86, suave(7.45, 8.55, t)) : punta(t) - 86, ab = mix(48, 30, suave(8.55, 8.95, t)); for (const l of [-1, 1]) { const T = [0x16232b, 0x35505c, 0x7f98a0, 0xe9f1ee, 0xb9c8ca, 0x5d747d, 0x1c2c35]; for (let y = -CIELO; y <= e; y++) { const k = (e - y) / 330, c = CX + l * (ab + k * 16 + Math.sin(k * 5) * 3), n = e - y < 26; for (let a = 0; a < 13; a++) { let co = T[a >> 1]; if (n && l * (6 - a) > 0 && Math.floor(y / 2.5) % 2) co = 0x22343d; if ((y + a * 2 | 0) % 97 === 0) co = 0xffffff; o.p(c - 6 + a, y + CIELO, co) } } } }
  if (t > 7.6 && t < 12.6) for (let i = 0; i < 9; i++) { const f = h2(i, 61), u = ((t - 7.6) * (.12 + f * .1) + h2(i, 63) * 1.7) % 1, d = mix(360, 120, u), w = ancho(d, t) - 10, x = CX + (h2(i, 62) * 2 - 1) * w + Math.sin(t * 2 + i) * 3; if (w > 10) o.bola(x, d + CIELO, 5 + f * 3, GLOBO) }
  // coagulo: plaquetas e hilos
  const vh = 1 - suave(23, 24.2, t); if (t > 11.5 && t < 24.5) { for (const s of ESTRE) { if (t < s.t) continue; const e = suave(s.t, s.t + .5, t), w = borde(Math.round(s.d), Math.min(t, 18), s.x < 0 ? 0 : 1), x = CX + s.x * w + s.sx * 50 * (1 - e), y = s.d + CIELO - s.sy * (1 - e), g = s.g * (t < s.t + .35 ? 1 : 1 + .1 * Math.sin(t * 6 + s.f * 9)); if (h2(s.d * 10, 5) < suave(15.2, 18, t) || t > 18 && !dentro(x, s.d)) continue; if (e < .9) o.bola(x, y, g * .8, GLOBO); else for (let b = -8; b <= 8; b++) for (let a = -8; a <= 8; a++) { const q = Math.hypot(a, b) / (g * (.72 + .34 * Math.cos(Math.atan2(b, a) * 8 + s.f * 6))); if (q < 1) o.p(x + a, y + b, q > .75 ? 0xc27a1c : q < .3 ? 0xfff3b4 : 0xf6bd45) } }
    if (t > 12.5) pintaHilos(o, HEB, t, (x, d) => d >= 10 && !(t > 18 && !dentro(x, d)) && !(t > 21 && d > sube), vh * mix(1, .62, suave(15, 18, t))) }
  if (t > 14.6 && t < 23) for (const b of BLANCAS) { const w = borde(Math.round(b.d), t, 0) - 5, x = CX + b.x * w + Math.sin(t * 1.7 + b.f) * 5, d = b.d + Math.cos(t * 1.3 + b.f) * 5; if (w < 8 || d < 12 || t > 21 && d > sube || h2(b.d * 9, 3) > suave(14.6, 15.8, t)) continue; o.bola(x, d + CIELO, 2.9, (u, v, q) => q > .8 ? 0xb59aa6 : 0xffffff) }
  // vasos nuevos asomando
  if (t > 21.1 && t < 23.6) { const w = borde(Math.round(sube + 6), t, 0); for (let x = CX - w + 8; x < CX + w - 6; x += 15) { const h = 9 + 3 * Math.sin(x + t * 4), y = frente(x) + CIELO; for (let k = -4; k <= 4; k++) { const q = Math.sqrt(Math.max(0, 1 - (k / 4.4) ** 2)) * h; o.linea(x + k, y - q, x + k, y - q + (Math.abs(k) > 2 ? h : 2), Math.abs(k) === 4 ? 0x6b1016 : 0xb52a32) } } for (let k = 0; k < 5; k++) { let py = null; for (let x = -w; x < w; x++) { const d = sube + 24 + k * 9 + Math.sin(x * .13 + k * 2) * 5; if (d < 235 && Math.abs(x) < borde(Math.round(d), t, 0)) o.linea(CX + x, d + CIELO, CX + x, d + CIELO + 1, 0xa82a34) } } }
  if (t > 15) MACRO.forEach((m, i) => { if (t < m.t) return; const [x, d] = macroEn(m, t); defensa(o, x, d + CIELO, m.g, m.f, t, i % 3 !== 0 && t < 19) })
  // destellos donde se cura
  const chis = (n, a, b, f) => { if (t < a || t > b) return; const e = Math.min(1, (t - a) * 4, (b - t) * 3); for (let i = 0; i < n; i++) { const fase = (t * 1.5 + h2(i, 81)) % 1, c = Math.floor(t * 1.5 + h2(i, 81)), [x, d] = f(h2(i, c, 82), h2(i, c, 83)); brillo(o, x, d + CIELO, Math.sin(fase * 3.14) * (3 + h2(i, 84) * 6) * e) } }
  chis(20, 19, 21, (a, b) => { const d = 245 + b * 135, w = ancho(d, 18); return [CX + (a < .5 ? -1 : 1) * w * (.55 + .5 * h2(a * 99, 1)), d] }); chis(18, 21.4, 23.3, (a, b) => [CX + (a * 2 - 1) * 75, sube - 20 + b * 50]); chis(16, 24.2, 25.4, (a, b) => [CX + (a * 2 - 1) * 105, -14 + b * 16])
  // costra pequena del final
  if (t > 24.1 && t < 25.4) { const w = 15 * (1 - suave(24.9, 25.4, t)); for (let x = -w; x <= w; x++) for (let k = 0; k < 5 * Math.sqrt(1 - (x / (w + .1)) ** 2) + 1; k++) o.p(CX + x, CIELO + 2 - k, k > 3 ? 0xb0522a : 0x7c2c18) }
  if (t > 10.05 && t < 12.6) gasa(o, t)
}
function gasa(o, t) { const y0 = mix(-190, -20, 1 - (1 - sat((t - 10.05) / .28)) ** 2) - 220 * suave(11.95, 12.5, t), roj = suave(10.35, 11.5, t); for (let x = 24; x < W - 24; x++) { const s = Math.sin(x * .034 + t * 2.4) * 5 * (1 - .5 * suave(10.3, 10.7, t) + suave(11.9, 12.2, t)), g = 34; for (let k = 0; k < g; k++) { const y = y0 + s + k + CIELO, m = 1 - k / g, em = roj * .5 + ruido(x * .22, 5) * .12 * roj, c = k === 0 || k === g - 1 ? 0x6a5f58 : m < em ? (k > g - 5 ? 0x7c1218 : (x + k * 2) % 7 ? 0xb02026 : 0xcf4643) : (x + k) % 6 === 0 ? 0xcfc6ba : k % 11 === 10 ? 0xb3a89c : x % 9 === 0 ? 0xe2dbd0 : 0xf7f3ea; o.p(x, y, c) } } }
