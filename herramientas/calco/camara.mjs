// PROTOTIPO del calco de un gol: camara.mjs (sigue la camara), detecta.mjs (personas), sigue.mjs (recorridos), exporta.mjs (a "jugada").
// Se ejecutan en una carpeta con f/001.png... (10 imagenes por segundo, 1152x648). Puntos del campo, balon y dorsales van a mano, para este clip.
// La camara de cada imagen: posicion fija, giro, inclinacion y zoom, ajustando las lineas del campo a lo blanco de la foto.
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
const FF = process.env.LOCALAPPDATA + '/Programs/Clipper/resources/ff/ffmpeg.exe', W = 1152, H = 648, N = fs.readdirSync('f').length
export const lee = i => execFileSync(FF, ['-v', 'error', '-i', `f/${String(i + 1).padStart(3, '0')}.png`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: 1 << 25 })
// P: [cx, cy, cz, giro, incl, f, balanceo]
export function proyecta(P, [x, y, z = 0]) {
  const [cx, cy, cz, g, t, f, r] = P, F = [Math.cos(t) * Math.cos(g), Math.cos(t) * Math.sin(g), -Math.sin(t)], R = [Math.sin(g), -Math.cos(g), 0], U = [Math.sin(t) * Math.cos(g), Math.sin(t) * Math.sin(g), Math.cos(t)]
  const v = [x - cx, y - cy, z - cz], d = a => v[0] * a[0] + v[1] * a[1] + v[2] * a[2], p = d(F); if (p < 1) return null
  const a = f * d(R) / p, b = -f * d(U) / p; return [W / 2 + a * Math.cos(r) - b * Math.sin(r), H / 2 + a * Math.sin(r) + b * Math.cos(r)]
}
export function suelo(P, sx, sy) {
  const [cx, cy, cz, g, t, f, r] = P, dx = sx - W / 2, dy = sy - H / 2, a = (dx * Math.cos(r) + dy * Math.sin(r)) / f, b = (-dx * Math.sin(r) + dy * Math.cos(r)) / f
  const F = [Math.cos(t) * Math.cos(g), Math.cos(t) * Math.sin(g), -Math.sin(t)], R = [Math.sin(g), -Math.cos(g), 0], U = [Math.sin(t) * Math.cos(g), Math.sin(t) * Math.sin(g), Math.cos(t)]
  const d = [0, 1, 2].map(k => F[k] + a * R[k] - b * U[k]), s = -cz / d[2]; return s > 0 ? [cx + d[0] * s, cy + d[1] * s] : null
}
export function minimo(fun, x0, paso, it = 600) {
  const n = x0.length; let S = [x0, ...x0.map((_, i) => x0.map((v, j) => v + (i === j ? paso[i] : 0)))].map(x => [fun(x), x])
  for (let k = 0; k < it; k++) {
    S.sort((a, b) => a[0] - b[0]); const c = x0.map((_, j) => S.slice(0, n).reduce((s, v) => s + v[1][j], 0) / n), en = a => { const x = c.map((v, j) => v + a * (v - S[n][1][j])); return [fun(x), x] }
    const r = en(1); if (r[0] < S[0][0]) { const e = en(2); S[n] = e[0] < r[0] ? e : r } else if (r[0] < S[n - 1][0]) S[n] = r; else { const q = en(r[0] < S[n][0] ? .5 : -.5); if (q[0] < Math.min(r[0], S[n][0])) S[n] = q; else S = S.map((v, i) => { if (!i) return v; const x = v[1].map((u, j) => (u + S[0][1][j]) / 2); return [fun(x), x] }) }
  }
  return S.sort((a, b) => a[0] - b[0])[0]
}
// las lineas del campo, cada medio metro
export const LINEAS = []
const raya = (x0, y0, x1, y1) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2); for (let i = 0; i <= n; i++) LINEAS.push([x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n]) }
raya(105, 0, 105, 68); raya(60, 0, 105, 0); raya(88.5, 13.84, 105, 13.84); raya(88.5, 13.84, 88.5, 54.16); raya(88.5, 54.16, 105, 54.16); raya(99.5, 24.84, 105, 24.84); raya(99.5, 24.84, 99.5, 43.16); raya(99.5, 43.16, 105, 43.16)
for (let a = -.93; a <= .93; a += .055) LINEAS.push([94 - 9.15 * Math.cos(a), 34 + 9.15 * Math.sin(a)])
function mapa(img) {
  const L = new Float32Array(W * H), V = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) { const r = img[i * 3], g = img[i * 3 + 1], b = img[i * 3 + 2]; L[i] = (r + g + b) / 3; V[i] = g > r * .95 && g > b * 1.05 ? 1 : 0 }
  const M = new Float32Array(W * H)
  for (let y = 7; y < H - 7; y++) for (let x = 7; x < W - 7; x++) { const i = y * W + x; let m = 0; for (const [a, b] of [[5 * W, -5 * W], [5, -5], [4 * W + 4, -4 * W - 4], [4 * W - 4, -4 * W + 4]]) { if (V[i + a] && V[i + b]) { const d = L[i] - Math.max(L[i + a], L[i + b]); if (d > m) m = d } } M[i] = Math.min(1, Math.max(0, m - 5) / 22) }
  return M
}
const borroso = (M, r) => { const o = new Float32Array(W * H), t = new Float32Array(W * H); for (let y = 0; y < H; y++) for (let x = r; x < W - r; x++) { let m = 0; for (let k = -r; k <= r; k++) m = Math.max(m, M[y * W + x + k] * (1 - Math.abs(k) / (r + 1))); t[y * W + x] = m } for (let y = r; y < H - r; y++) for (let x = 0; x < W; x++) { let m = 0; for (let k = -r; k <= r; k++) m = Math.max(m, t[(y + k) * W + x] * (1 - Math.abs(k) / (r + 1))); o[y * W + x] = m } return o }
const nota = (M, P) => { let s = 0, n = 0; for (const p of LINEAS) { const q = proyecta(P, p); if (!q) continue; const x = q[0] | 0, y = q[1] | 0; if (x < 8 || y < 70 || x >= W - 8 || y >= H - 8) continue; s += M[y * W + x]; n++ } return n < 60 ? 0 : -s / Math.sqrt(n) }
export function calibra() {
  // puntos marcados a mano en la imagen 11
  const PUNTOS = [[105, 0, 458, 202], [105, 13.84, 282, 245], [88.5, 13.84, 731, 278], [105, 24.84, 100, 290], [99.5, 24.84, 248, 301], [88.5, 26.69, 563, 338], [88.5, 41.31, 305, 430], [84.85, 34, 605, 372]]
  const err = P => { let s = 0; for (const [x, y, u, v] of PUNTOS) { const q = proyecta(P, [x, y]); s += q ? (q[0] - u) ** 2 + (q[1] - v) ** 2 : 1e7 } if (P[2] < 8 || P[2] > 45 || P[1] < 75 || P[1] > 160) s += 1e6; return s + (P[6] * 300) ** 2 }
  let best = [1e18]; for (const cx of [55, 70, 85]) for (const cy of [95, 120]) for (const f of [1500, 2500]) { const g = Math.atan2(20 - cy, 90 - cx); let r = minimo(err, [cx, cy, 20, g, .25, f, 0], [8, 8, 4, .1, .05, 300, .01], 1500); r = minimo(err, r[1], [3, 3, 2, .03, .02, 100, .005], 1500); if (r[0] < best[0]) best = r }
  console.log('puntos: error medio', Math.sqrt(best[0] / PUNTOS.length).toFixed(1), 'px', best[1].map(v => +v.toFixed(3)))
  const C = Array(N); const ajusta = (i, previo) => { const M = mapa(lee(i)); let P = previo; for (const r of [9, 4, 2]) { const B = borroso(M, r), fun = q => nota(B, [P[0], P[1], P[2], q[0], q[1], q[2], q[3]]) + ((q[2] - previo[5]) / 500) ** 2; const q = minimo(fun, [P[3], P[4], P[5], P[6]], [r * .002, r * .001, r * 4, .002], 220)[1]; P = [P[0], P[1], P[2], ...q] } C[i] = P; return -nota(borroso(M, 2), P) }
  const notas = []; notas[10] = ajusta(10, best[1]); for (let i = 11; i < N; i++) notas[i] = ajusta(i, i > 11 ? C[i - 1].map((v, k) => v + (v - C[i - 2][k]) * .6) : C[i - 1]); for (let i = 9; i >= 0; i--) notas[i] = ajusta(i, C[i + 1])
  console.log('ajuste', notas.map(v => v.toFixed(1)).join(' '))
  return C
}
